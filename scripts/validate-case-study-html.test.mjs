import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { isFileLoadingAllowed, resolveConfig } from 'vite';
import { validateFinalPage, validateProfile } from './validate-case-study-html.mjs';
import { PRERENDER_ROUTES, SITE_URL } from './case-study-metadata.mjs';
import { metadataForPath } from '../src/data/routeMetadata.js';

// Exercise the real production output. Mutate only in memory.
const route = '/case-studies/regimpact-ai';
const html = await readFile(`dist${route}/index.html`, 'utf8');

test('accepts the completed case study', () => validateFinalPage(route, html));

test('dev server retains Vite defaults and denies private workspace files', async () => {
  const defaults = await resolveConfig({ configFile: false }, 'serve');
  const config = await resolveConfig({}, 'serve');
  for (const pattern of defaults.server.fs.deny) {
    assert(config.server.fs.deny.includes(pattern), pattern);
  }
  for (const directory of ['.agents', '.codex', '.aws', '.git']) {
    assert.equal(isFileLoadingAllowed(config, `${config.root}/${directory}/sample.txt`), false, directory);
  }
});

const cases = [
  ['missing language', 'lang="en"', '', /page language/],
  ['duplicate author', '</head>', '<meta name="author" content="Unknown"></head>', /exactly one author/],
  ['disabled viewport zoom', 'initial-scale=1.0', 'initial-scale=1.0,user-scalable=no', /match/],
  ['missing title', /<title>.*?<\/title>/, '', /exactly one title/],
  ['incorrect title', /<title>.*?<\/title>/, '<title>Home</title>', /incorrect title/],
  ['empty description', /name="description" content="[^"]*"/, 'name="description" content=""', /incorrect description/],
  ['duplicate canonical', '</head>', '<link rel="canonical" href="/" /></head>', /exactly one canonical/],
  ['wrong canonical', /rel="canonical" href="[^"]*"/, 'rel="canonical" href="/"', /incorrect canonical/],
  ['blocked indexing', 'index, follow', 'noindex, nofollow', /incorrect robots/],
  ['relative OG image', /property="og:image" content="[^"]*"/, 'property="og:image" content="/card.jpg"', /incorrect og:image/],
  ['missing Twitter card', /<meta name="twitter:card"[^>]*>/, '', /exactly one twitter:card/],
  ['missing JSON-LD', /<script type="application\/ld\+json".*?<\/script>/, '', /JSON-LD types/],
  ['malformed JSON-LD', '"@context":', '"@context"!', /malformed JSON-LD/],
  ['incorrect JSON-LD', '"https://schema.org"', '"https://example.org"', /JSON-LD content/],
  ['wrong route', `data-prerendered="${route}"`, 'data-prerendered="/"', /wrong prerendered route/],
  ['missing heading', /<h1\b[^>]*>[\s\S]*?<\/h1>/, '', /one primary heading/],
  ['empty heading', /<h1\b[^>]*>[\s\S]*?<\/h1>/, '<h1><span></span></h1>', /empty primary heading/],
  ['extra heading', '</body>', '<h1>Extra</h1></body>', /one primary heading/],
  ['pending boundary', '</body>', '<!--$?--></body>', /unresolved rendering boundary/],
  ['failed boundary', '</body>', '<!--$!--></body>', /unresolved rendering boundary/],
  ['streaming script', '</body>', '<script></script></body>', /streaming script/]
];

test('the independent profile has a consistent canonical and social preview', async () => {
  const profile = await readFile('dist/profile/index.html', 'utf8');
  validateProfile(profile);
  assert.throws(() => validateProfile(profile.replace('og:url', 'og:other')), /og:url/);
  assert.throws(() => validateProfile(profile.replace('profile/', 'about/')), /canonical/);
});

test('public entity and breadcrumb links point to canonical pages without redirects', () => {
  const urls = new Set(PRERENDER_ROUTES.map(path => SITE_URL + path));
  const [profile, person, site] = metadataForPath('/').structuredData;
  assert.equal(profile.mainEntity['@id'], person['@id']);
  assert.equal(profile.isPartOf['@id'], site['@id']);
  assert.equal(site.publisher['@id'], person['@id']);
  for (const path of PRERENDER_ROUTES) {
    const { structuredData, canonical, imageAlt } = metadataForPath(path);
    assert(imageAlt && imageAlt !== 'undefined');
    for (const record of structuredData) {
      if (record.author) assert.equal(record.author['@id'], person['@id']);
      if (record['@type'] !== 'BreadcrumbList') continue;
      assert.equal(record.itemListElement.at(-1).item, canonical);
      record.itemListElement.forEach(({ item, position }, i) => {
        assert(urls.has(item), item);
        assert.equal(position, i + 1);
      });
    }
  }
});

test('legacy paths redirect to existing directories and unknown paths have a static 404', async () => {
  const redirects = await readFile('dist/_redirects', 'utf8');
  const rules = redirects.split(/\r?\n/).filter(line => line && !line.startsWith('#'));
  for (const [from, to] of [['/case-studies', '/projects/'], ['/case-studies/policygpt', '/case-studies/policygpt-enterprise/']]) {
    assert(rules.includes(`${from} ${to} 301`));
    assert((await readFile(`dist${to}index.html`, 'utf8')).includes('data-prerendered='));
  }
  assert(!rules.some(line => line.startsWith('/*')));
  assert.doesNotMatch(await readFile('netlify.toml', 'utf8'), /from\s*=\s*"\/\*"/);
  assert.match(await readFile('dist/404.html', 'utf8'), /name="robots" content="noindex/);
});

test('homepage serves the lossless preview with the approved PNG fallback', async () => {
  const home = await readFile('dist/index.html', 'utf8');
  assert.match(home, /clause-comparison-2048\.webp 2048w/);
  assert.match(home, /src="\/images\/regimpact-walkthrough\/clause-comparison.png"/);
  const webp = await readFile('dist/images/responsive/clause-comparison-2048.webp');
  assert.equal(webp.toString('ascii', 12, 16), 'VP8L');
  assert.equal((home.match(/rel="preload" as="image" href="\/images\/hero-leap.webp"/g) ?? []).length, 1);
});

for (const [name, pattern, replacement, error] of cases) {
  test(`rejects ${name}`, () => {
    const invalid = html.replace(pattern, () => replacement);
    assert.notEqual(invalid, html, 'test mutation did not match the generated page');
    assert.throws(() => validateFinalPage(route, invalid), error);
  });
}
