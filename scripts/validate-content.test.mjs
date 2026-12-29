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

test('TriageAI identifies both evaluation snapshots and limits its metrics to offline testing', () => {
  const { registry } = snapshots;
  const study = output('/case-studies/triageai');
  for (const url of [registry.url, registry.cardUrl, registry.comparisonUrl, registry.notebookUrl, registry.predictionUrl]) {
    assert.ok(study.includes(url), url);
  }
  assert.match(study, /SAIT/);
  assert.match(study, /separate rules can escalate the suggestion to ESI 2/i);
  assert.doesNotMatch(study, /ESI 1\/2 escalation/);
  assert.match(study, /offline registry test/i);
  const denominator = Number(registry.trueEsi3.replaceAll(',', ''));
  assert.equal((100 * Number(registry.count) / denominator).toFixed(2) + '%', registry.downgrade);
  for (const route of ['/case-studies/triageai', '/writing/lightgbm-vs-xgboost', '/writing/model-evaluation']) {
    const page = output(route);
    for (const value of [registry.macroF1, registry.esi5F1, registry.downgrade, registry.trueEsi3]) {
      assert.ok(page.includes(value), route + ' missing ' + value);
    }
  }
});

test('RegImpact distinguishes section search from mapping and keeps adjudication pending', () => {
  const study = output('/case-studies/regimpact-ai');
  assert.match(study, /retrieval\.py/);
  assert.match(study, /control_mapping\.py/);
  assert.match(study, /adjudication remain pending/);
  assert.match(study, /HTTP 403/);
  assert.match(details['regimpact-ai'].decision, /token overlap/i);
  assert.doesNotMatch(study, /fused for control discovery/);
});

test('synthetic and scripted evaluations retain their denominators and limitations', () => {
  const { holdout, checker, walkthrough } = snapshots;
  for (const [slug, ...facts] of [
    ['policygpt-enterprise', holdout.passed, holdout.declined, 'fictional', 'locked'],
    ['resumeiq', checker.blocked, checker.falsePositives, 'synthetic', 'independent human review'],
    ['product-finder-ai-agent', walkthrough.conversations, walkthrough.turns, 'fictional jacket', 'rate limits']
  ]) {
    const study = output('/case-studies/' + slug);
    for (const fact of facts) assert.ok(study.includes(fact), slug + ' missing ' + fact);
  }
});

test('Work serves dashboard derivatives with a full-size PNG fallback', () => {
  const html = output('/projects');
  const paths = [...html.matchAll(/(\/images\/responsive\/triage-dashboard-(\d+)\.webp) (\d+)w/g)];
  assert.deepEqual(paths.map(match => match[2]), ['640', '1280', '2944']);
  for (const [, path, width, descriptor] of paths) {
    assert.equal(width, descriptor);
    const bytes = readFileSync('dist' + path);
    assert.equal(bytes.toString('ascii', 8, 16), 'WEBPVP8L');
    assert.equal((bytes.readUInt32LE(21) & 0x3fff) + 1, Number(width));
  }
  assert.match(html, /01-command-center\.png/);
  assert.match(output('/case-studies/triageai'), /05-prediction-result\.png/);
});

test('RegImpact architecture lists seven components without stage markers', () => {
  const page = output('/case-studies/regimpact-ai');
  const section = page.split('<h2 id="architecture"')[1].split('<h2')[0];
  assert.match(section, /<ul aria-label="System Architecture"/);
  assert.match(section.replaceAll('<!-- -->', ''), /7 Components/);
  assert.equal(section.match(/<li\b/g)?.length, 7);
  assert.doesNotMatch(section, /<ol\b|>Stage[s]?<|>0[1-7]</i);
});

test('study workflows retain their ordered steps and established section IDs', () => {
  for (const [slug, id, title, count] of [
    ['regimpact-ai', 'product-workflow', 'Review Workflow', 9],
    ['regimpact-ai', 'azure-delivery-architecture', 'Azure Deployment Pipeline', 8],
    ['regimpact-ai', 'cloud-cost-staging-architecture', 'Staging Workflow', 5],
    ['policygpt-enterprise', 'architecture-flow', 'Processing Pipeline', 6],
    ['policygpt-enterprise', 'docker-and-operations', 'Startup Workflow', 4],
    ['resumeiq', 'architecture', 'Data Flow', 4],
    ['product-finder-ai-agent', 'how-a-search-works', 'Agent Workflow', 4]
  ]) {
    const page = output('/case-studies/' + slug);
    const section = page.split('<h2 id="' + id + '"')[1].split('<h2')[0];
    const list = section.match(/<ol\b[^>]*>.*?<\/ol>/s)?.[0];
    assert.ok(list?.includes('aria-label="' + title + '"'), title);
    assert.equal(list.match(/<li\b/g)?.length, count, title);
    assert.equal(list.match(/>Stage</g)?.length, count, title);
  }
  assert.doesNotMatch(output('/case-studies/policygpt-enterprise'), /0\d · (Supported|Degraded|Rejected)/);
});
