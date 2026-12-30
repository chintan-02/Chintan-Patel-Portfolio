import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { catalogProjects, projects } from '../src/data/projects.js';
import { areas } from '../src/data/portfolioMap.js';
import { navLinks } from '../src/data/navLinks.js';
import { metadataForPath, pageTags } from '../src/data/routeMetadata.js';
import { PRERENDER_ROUTES as routes } from './case-study-metadata.mjs';
import { validateSelectedWork } from './validate-content.mjs';

const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const shell = await readFile('dist/index.html', 'utf8');
const staticNav = '<noscript><nav class="static-nav" aria-label="Site navigation">' +
  navLinks.map(({ href, label }) => `<a href="${escape(href)}">${escape(label)}</a>`).join('') +
  '</nav></noscript>';
const serverDirectory = resolve('dist/.prerender');

// Read Vite's client graph before the temporary server output replaces it.
const manifest = JSON.parse(await readFile(resolve(serverDirectory, 'client.json'), 'utf8'));
const pageStyles = new Map([
  ['/', manifest['src/pages/Home.jsx'].css],
  ['/projects', manifest['src/pages/Projects.jsx'].css]
]);
// Vite extracts the diagrams into a shared chunk. Include its CSS before hydration
// on the studies that import it, without adding it to the application shell.
for (const { study, caseStudyUrl } of projects) {
  const entry = manifest[`src/content/case-studies/${study}.mdx`];
  const imports = (entry.imports ?? []).filter(key => key !== 'index.html');
  const styles = [entry, ...imports.map(key => manifest[key])].flatMap(chunk => chunk.css ?? []);
  pageStyles.set(caseStudyUrl, [...new Set(styles)]);
}

try {
  await build({ build: { ssr: 'src/entry-server.jsx', outDir: serverDirectory, emptyOutDir: true, minify: false } });
  const { render } = await import(pathToFileURL(resolve(serverDirectory, 'entry-server.js')));
  for (const route of new Set(routes)) {
    const metadata = metadataForPath(route);
    const html = await render(route);
    assert(!html.includes('<script'), `${route}: unexpected streaming script`);
    assert(html.includes('<h1'), `${route}: missing primary heading`);
    assert(!html.includes('<!--$!-->') && !html.includes('<!--$?-->'), `${route}: unresolved server rendering boundary`);
    const tags = pageTags(metadata);
    let page = shell.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, '')
      .replace(/<link\b[^>]*rel="canonical"[^>]*>/gi, '')
      .replace(/<meta\b[^>]*(?:name="(?:description|robots|twitter:[^"]+)"|property="og:[^"]+")[^>]*>/gi, '');
    const head = `<title>${escape(metadata.title)}</title>\n<link rel="canonical" href="${escape(metadata.canonical)}" />\n` +
      tags.map(([attribute, key, value]) => `<meta ${attribute}="${key}" content="${escape(value)}" />`).join('\n') +
      metadata.structuredData.map(data => `<script type="application/ld+json" data-page-meta-json-ld="true">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`).join('\n') +
      (pageStyles.get(route) ?? []).map(name => `<link rel="stylesheet" href="/${name}" />`).join('\n') +
      `<noscript><style>
        .prerender-reveal{opacity:1!important;transform:none!important}
        .home-nav-controls,.static-nav{display:none!important}
        @media(max-width:900px){
          .static-nav{display:flex!important;justify-content:center;flex-wrap:wrap;padding:8px;gap:4px 16px}
          .static-nav a{padding:8px 0;text-decoration:underline}
          .home-scroll-header{position:static!important}
          #main-content.pt-20{padding-top:0}
        }
      </style></noscript>`;
    page = page.replace('</head>', `${head}\n</head>`)
      .replace('<body>', `<body>${staticNav}`)
      .replace('<div id="root"></div>', () => `<div id="root" data-prerendered="${escape(route)}">${html}</div>`);
    assert(page.includes(`data-prerendered="${route}"`), `${route}: root replacement failed`);
    assert.equal((page.match(/<link rel="canonical"/g) ?? []).length, 1, `${route}: duplicate canonicals`);
    assert.equal((page.match(/<title>/g) ?? []).length, 1, `${route}: duplicate titles`);
    if (route === '/') {
      assert(page.includes('explore-by-role') && page.includes('id="selected-work"'));
      validateSelectedWork(html);
    }
    if (route === '/projects') {
      assert(html.includes('id="engineering-portfolio-map"') && html.includes('id="roadmap"'));
      const mapped = [...html.matchAll(/data-project="([^"]+)"/g)].map(match => match[1]);
      const stops = [...html.matchAll(/id="([^"]+)" class="project-stop"/g)].map(match => match[1]);
      assert.deepEqual(mapped, areas.flatMap(area => area.entries), 'Portfolio Map membership or order');
      assert.deepEqual(stops, catalogProjects(projects).map(p => p.slug), 'Work membership or order');
    }
    if (route === '/case-studies/regimpact-ai') {
      assert(html.includes('id="verified-local-walkthrough"'), 'Missing Engineering walkthrough destination');
    }
    if (route === '/case-studies/triageai') {
      assert(page.includes('70.37%') && page.includes('54.70%'));
      assert(html.includes('model card') && html.includes('earlier experiment') && html.includes('Where the API can differ.'));
    }
    if (route.startsWith('/writing/')) assert(page.includes('TechArticle') && page.includes('prose-ai'));
    if (route === '/writing/regimpact-human-ai-evaluation') {
      assert(page.includes('When AI Labels Aren’t Ground Truth'));
      assert(page.includes('82.35%') && page.includes('single_human_reference'));
      assert(page.includes('2026-11-15'), `${route}: missing structured publication date`);
    }
    if (route === '/writing/regimpact-secure-ai-companion') {
      assert(page.includes('Before Building the Agent'));
      assert(page.includes('Browser-token passthrough') && page.includes('REGIMPACT_COMPANION_ACCESS_ENABLED'));
      assert(page.includes('2026-11-16'), `${route}: missing structured publication date`);
    }
    const output = route === '/' ? 'dist/index.html' : `dist${route}/index.html`;
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, page);
    console.log(`Prerendered and validated ${route}`);
  }
  // Keep the sitemap aligned with real canonical pages, including every published article.
  const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    [...new Set(routes)].map(route => `  <url><loc>${escape(metadataForPath(route).canonical)}</loc></url>`).join('\n') + '\n</urlset>\n';
  await writeFile('dist/sitemap.xml', sitemap);
} finally {
  await rm(serverDirectory, { recursive: true, force: true });
}
