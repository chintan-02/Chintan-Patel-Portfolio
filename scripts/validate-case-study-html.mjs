import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { metadataForPath } from '../src/data/routeMetadata.js';
import {
  CASE_STUDY_ROUTES,
  PRERENDER_ROUTES,
  SITE_URL,
  REQUIRED_META_FIELDS
} from './case-study-metadata.mjs';

const SOURCE_HTML = 'dist/index.html';
const FINAL_FIELDS = [
  ...REQUIRED_META_FIELDS,
  { kind: 'meta-property', key: 'og:site_name', expected: () => 'Chintan Patel Portfolio' },
  { kind: 'meta-property', key: 'og:locale', expected: () => 'en_CA' }
];

function decodeHtml(value) {
  return value
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&');
}

function parseAttributes(tag) {
  const attributes = {};
  const pattern = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;
  let match;

  while ((match = pattern.exec(tag))) {
    attributes[match[1].toLowerCase()] = decodeHtml(
      match[2] ?? match[3] ?? match[4] ?? ''
    );
  }

  return attributes;
}

function valuesForField(html, field) {
  if (field.kind === 'title') {
    return Array.from(html.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi), (match) =>
      decodeHtml(match[1].trim())
    );
  }

  if (field.kind === 'canonical') {
    return Array.from(html.matchAll(/<link\b[^>]*>/gi))
      .map((match) => parseAttributes(match[0]))
      .filter((attributes) => attributes.rel?.toLowerCase() === 'canonical')
      .map((attributes) => attributes.href);
  }

  const identifyingAttribute = field.kind === 'meta-name' ? 'name' : 'property';
  return Array.from(html.matchAll(/<meta\b[^>]*>/gi))
    .map((match) => parseAttributes(match[0]))
    .filter((attributes) => attributes[identifyingAttribute] === field.key)
    .map((attributes) => attributes.content);
}

function stripCrawlerMetadata(html) {
  return html
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, '')
    .replace(/<meta\b[^>]*>/gi, (tag) => {
      const attributes = parseAttributes(tag);
      const targeted = REQUIRED_META_FIELDS.some(
        (field) =>
          (field.kind === 'meta-name' && attributes.name === field.key) ||
          (field.kind === 'meta-property' && attributes.property === field.key)
      );
      return targeted ? '' : tag;
    })
    .replace(/<link\b[^>]*>/gi, (tag) => {
      const attributes = parseAttributes(tag);
      return attributes.rel?.toLowerCase() === 'canonical' ? '' : tag;
    })
    .replace(/\s+/g, ' ')
    .trim();
}

function validateHead(html, expected, fields) {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
  assert(head, 'missing head');
  const markup = head.replace(/<!--[\s\S]*?-->/g, '');
  for (const field of fields) {
    const values = valuesForField(markup, field);
    const value = field.expected(expected);
    assert.equal(values.length, 1, `expected exactly one ${field.key}, found ${values.length}`);
    assert(values[0]?.trim() && value != null && values[0] === String(value),
      `incorrect ${field.key}: expected "${value}", found "${values[0]}"`);
  }
  assert.equal(expected.canonical, SITE_URL + expected.route, 'incorrect canonical for route');
  assert.equal(new URL(expected.image).origin, SITE_URL, 'social image must use the production origin');
  return markup;
}

function validateDocument(html) {
  assert.match(html, /<html\b[^>]*\blang="en"/i, 'missing page language');
  for (const key of ['viewport', 'theme-color', 'author']) {
    const tags = [...html.matchAll(/<meta\b[^>]*>/gi)]
      .map(match => parseAttributes(match[0])).filter(tag => tag.name === key);
    assert.equal(tags.length, 1, `expected exactly one ${key}`);
    const content = tags[0].content;
    if (key === 'viewport') assert.match(content, /^width=device-width,\s*initial-scale=1(?:\.0)?$/);
    if (key === 'theme-color') assert.match(content, /^#[\da-f]{6}$/i);
    if (key === 'author') assert.equal(content, 'Chintan Patel');
  }
}

export function validateProfile(html) {
  validateDocument(html);
  const home = metadataForPath('/');
  const route = '/profile/';
  const title = 'Profile of ' + home.title;
  const description = 'Meet Chintan Patel, an Edmonton-based developer building applied AI systems with Python and FastAPI.';
  validateHead(html, { ...home, route, title, description, canonical: SITE_URL + route }, FINAL_FIELDS);
  assert.equal(html.match(/<h1\b/gi)?.length, 1, 'expected one profile heading');
}

export function validateFinalPage(route, html) {
  validateDocument(html);
  const runtime = metadataForPath(route);
  const expected = { route, ...runtime };
  assert.equal(runtime.robots, 'index, follow', 'public route must be indexable');
  const head = validateHead(html, expected, FINAL_FIELDS);
  const records = [...head.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter(match => parseAttributes(match[1]).type === 'application/ld+json')
    .map(match => {
      assert.equal(parseAttributes(match[1])['data-page-meta-json-ld'], 'true', 'missing JSON-LD marker');
      try {
        return JSON.parse(match[2]);
      } catch {
        throw new Error('malformed JSON-LD');
      }
    });
  let types = [];
  if (route === '/') types = ['ProfilePage', 'Person', 'WebSite'];
  if (route.startsWith('/case-studies/')) types = ['CreativeWork', 'BreadcrumbList'];
  if (route.startsWith('/writing/')) types = ['TechArticle', 'BreadcrumbList'];
  assert.deepEqual(records.map(record => record?.['@type']), types, 'missing or incorrect JSON-LD types');
  assert.deepEqual(records, runtime.structuredData, 'incorrect JSON-LD content');

  const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1];
  assert(body?.includes(`<div id="root" data-prerendered="${route}">`), 'wrong prerendered route');
  assert(!/<!--\$[!?]-->|<script\b/i.test(body), 'unresolved rendering boundary or streaming script');
  const content = body.replace(/<!--[\s\S]*?-->/g, '');
  const headings = [...content.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  assert.equal(headings.length, 1, 'expected one primary heading');
  assert(headings[0][1].replace(/<[^>]+>/g, '').trim(), 'empty primary heading');
}

export function validateLinks(pages) {
  const targets = new Map();
  for (const [route, html] of pages) {
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => decodeHtml(m[1]));
    targets.set(route, new Set(ids));
  }
  for (const [route, html] of pages) {
    for (const [tag] of html.matchAll(/<a\s[^>]*>/gi)) {
      const { href } = parseAttributes(tag);
      if (href == null) continue;
      const url = new URL(href, SITE_URL + route);
      assert(['https:', 'mailto:'].includes(url.protocol) && !url.username && !url.password,
        route + ' contains an unsafe link');
      if (url.origin !== SITE_URL || url.pathname === '/Chintan_Patel_Resume.pdf') continue;
      const ids = targets.get(url.pathname);
      assert(ids, route + ' links to unknown page ' + href);
      if (url.hash) assert(ids.has(decodeURIComponent(url.hash.slice(1))), route + ' missing fragment ' + href);
    }
  }
}

export function validateOutputPaths(files) {
  for (const file of files) {
    assert(!/(^|\/)(?:\.(?:agents|git|codex|aws|prerender|env)(?:[./]|$)|drafts?(?:\/|$))|\.(?:mdx?|pem|key|log|map)$/i.test(file),
      'unexpected private or source file in build: ' + file);
  }
}

async function validateBuild(shellOnly) {
  const errors = [];
  const pages = new Map();
  const shell = shellOnly ? stripCrawlerMetadata(await readFile(SOURCE_HTML, 'utf8')) : null;
  const routes = shellOnly ? CASE_STUDY_ROUTES : PRERENDER_ROUTES.map(route => ({
    route, output: route === '/' ? SOURCE_HTML : `dist${route}/index.html`
  }));
  for (const item of routes) {
    try {
      const html = await readFile(item.output, 'utf8');
      if (shellOnly) {
        validateHead(html, item, REQUIRED_META_FIELDS);
        assert.equal(stripCrawlerMetadata(html), shell, 'Vite application shell differs from home');
      } else {
        validateFinalPage(item.route, html);
        pages.set(item.route, html);
      }
    } catch (error) {
      errors.push(`${item.output}: ${error.message}`);
    }
  }

  if (!shellOnly) {
    validateOutputPaths(await readdir('dist', { recursive: true }));
    const images = new Set(PRERENDER_ROUTES.map(route => new URL(metadataForPath(route).image).pathname));
    for (const path of images) {
      const file = await stat('dist' + path);
      assert(file.isFile() && file.size > 0, 'missing social image ' + path);
    }
    const errorPage = await readFile('dist/404.html', 'utf8');
    assert(/<meta name="robots" content="noindex[,"]/.test(errorPage), '404 must be noindex');
    const profile = await readFile('dist/profile/index.html', 'utf8');
    assert.equal(profile, await readFile('public/profile/index.html', 'utf8'), 'static profile changed during build');
    validateProfile(profile);
    pages.set('/profile/', profile);
    if (!errors.length) validateLinks(pages);
    const sitemap = await readFile('dist/sitemap.xml', 'utf8');
    assert.equal(sitemap, await readFile('public/sitemap.xml', 'utf8'), 'refresh public/sitemap.xml from the generated sitemap');
    const robots = await readFile('dist/robots.txt', 'utf8');
    assert(robots.split(/\r?\n/).includes('Sitemap: ' + SITE_URL + '/sitemap.xml'), 'missing canonical sitemap in robots.txt');
    const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => decodeHtml(match[1]));
    assert.deepEqual(locations.sort(), PRERENDER_ROUTES.map(route => SITE_URL + route).sort(),
      'sitemap differs from expected routes');
  }
  if (errors.length) throw new Error(errors.join('\n'));
  console.log(shellOnly
    ? `Verified ${routes.length} intermediate Vite shells`
    : `Verified ${routes.length} final prerendered pages, sitemap and static /profile/`);
}

if (import.meta.filename === process.argv[1]) {
  try {
    await validateBuild(process.argv.includes('--shell'));
  } catch (error) {
    console.error('Metadata validation failed:', error.message);
    process.exitCode = 1;
  }
}
