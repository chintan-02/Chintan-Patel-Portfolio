import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { PRERENDER_ROUTES, CASE_STUDY_ROUTES } from './case-study-metadata.mjs';
import { validateContent } from './validate-content.mjs';
import { validateFinalPage } from './validate-case-study-html.mjs';
import { projects, selectedProjects, catalogProjects } from '../src/data/projects.js';
import { areas, details, roadmap } from '../src/data/portfolioMap.js';
import { portfolioRoles, roleEvidence } from '../src/data/roleEvidence.js';
import { writingItems } from '../src/data/writing.js';
import * as snapshots from '../src/data/projectEvidence.js';
import { metadataForPath, pageTags } from '../src/data/routeMetadata.js';

test('public inventory and role evidence are complete', () => {
  validateContent();
  assert.equal(projects.length, 5);
  assert.equal(writingItems.length, 13);
  assert.equal(roadmap.filter(p => p.maturity === 'foundation').length, 2);
  assert.equal(roadmap.filter(p => p.maturity === 'planned').length, 2);
  assert.equal(portfolioRoles.flatMap(r => r.evidence).length, 14);
  assert.equal(new Set(PRERENDER_ROUTES).size, 25);
});

test('changing home order and selection preserves Work membership, order and capture scope', () => {
  const records = structuredClone(projects);
  const original = catalogProjects(records).map(p => p.slug);
  records[0].homepage.order = 3;
  records[2].homepage.order = 1;
  delete records[1].homepage.order;
  const home = selectedProjects(records);
  assert.deepEqual(home.map(p => p.slug), ['policygpt', 'regimpact-ai']);
  assert.equal(home[1].homepage.captureScope, 'Synthetic data');
  assert.deepEqual(catalogProjects(records).map(p => p.slug), original);
});

const first = (list, patch) => [{ ...list[0], ...patch }, ...list.slice(1)];
for (const [name, patch, error] of [
  ['duplicate slug', { upcoming: first(roadmap, { slug: projects[0].slug }) }, /duplicate slug/],
  ['private draft', { articles: first(writingItems, { draft: true }) }, /non-public/],
  ['planned demo', { upcoming: first(roadmap, { liveUrl: 'https:\/\/example.org/' }) }, /unpublished route/],
  ['missing source', { sources: { ...snapshots, staging: {} } }, /missing source/],
  ['conflicting result', { dialogs: { ...details, policygpt: { ...details.policygpt, limit: 'unrelated' } } }, /conflicting dialog/],
  ['unlisted MDX', { studies: first(projects, { study: 'missing' }) }, /MDX mismatch/],
  ['unmapped project', { groups: areas.slice(1) }, /map membership/],
  ['missing limitation', { dialogs: { ...details, triageai: { ...details.triageai, limit: '' } } }, /missing scope/],
  ['unknown path', { roles: first(portfolioRoles, { evidence: ['missing'] }) }, /unknown project/]
]) {
  test('rejects ' + name, () => assert.throws(() => validateContent(patch), error));
}

const output = route => readFileSync('dist' + (route === '/' ? '' : route) + '/index.html', 'utf8');
test('the same scoped result reaches both selectors, role, dialog and generated MDX', () => {
  const { passed } = snapshots.holdout;
  const policy = projects.find(p => p.slug === 'policygpt');
  assert(policy.homepage.metrics.some(m => m.value === passed));
  assert(policy.metrics.some(m => m.value === passed));
  assert(roleEvidence.retrieval.proof.includes(passed));
  assert(details.policygpt.limit.includes(passed));
  for (const route of ['/', '/projects', policy.caseStudyUrl]) assert(output(route).includes(passed), route);
});

test('shell, final head, client and structured data agree on all routes', () => {
  for (const route of PRERENDER_ROUTES) {
    const meta = metadataForPath(route);
    assert.deepEqual(metadataForPath(route === '/' ? route : route + '/'), meta);
    validateFinalPage(route, output(route));
    const shell = CASE_STUDY_ROUTES.find(r => r.route === route);
    if (shell) assert.deepEqual(shell, { route, output: shell.output, ...meta });
    const tags = Object.fromEntries(pageTags(meta).map(([, key, value]) => [key, value]));
    for (const key of ['title', 'description', 'image']) {
      assert.equal(tags['og:' + key], meta[key]);
      assert.equal(tags['twitter:' + key], meta[key]);
    }
    assert.equal(tags['og:image:alt'], tags['twitter:image:alt']);
    assert.equal(tags['og:image:type'], meta.imageType);
    if (meta.ogType === 'article') {
      assert.equal(meta.structuredData[0].image, meta.image);
      assert.equal(meta.structuredData[0].description, meta.description);
    }
  }
});

test('unknown routes clear article metadata and cannot be indexed', () => {
  for (const path of ['/writing/private', '/case-studies/constructor', '/missing']) {
    const meta = metadataForPath(path);
    assert.equal(meta.robots, 'noindex, nofollow');
    assert.equal(meta.ogType, 'website');
    assert.deepEqual(meta.structuredData, []);
  }
});
