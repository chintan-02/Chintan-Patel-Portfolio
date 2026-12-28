import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { validateFinalPage } from './validate-case-study-html.mjs';

// Exercise the real production output. Mutate only in memory.
const route = '/case-studies/regimpact-ai';
const html = await readFile(`dist${route}/index.html`, 'utf8');

test('accepts the completed case study', () => validateFinalPage(route, html));

const cases = [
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

for (const [name, pattern, replacement, error] of cases) {
  test(`rejects ${name}`, () => {
    const invalid = html.replace(pattern, () => replacement);
    assert.notEqual(invalid, html, 'test mutation did not match the generated page');
    assert.throws(() => validateFinalPage(route, invalid), error);
  });
}
