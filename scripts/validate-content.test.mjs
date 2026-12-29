import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { PRERENDER_ROUTES, CASE_STUDY_ROUTES } from './case-study-metadata.mjs';
import { validateContent, validateSelectedWork } from './validate-content.mjs';
import { maps } from '../src/components/ui/architectureMaps.js';
import { validateFinalPage, validateLinks, validateOutputPaths } from './validate-case-study-html.mjs';
import { projects, selectedProjects, catalogProjects, walkthroughUrl } from '../src/data/projects.js';
import { areas, details, roadmap } from '../src/data/portfolioMap.js';
import { portfolioRoles, roleEvidence } from '../src/data/roleEvidence.js';
import { fieldNotes, writingItems } from '../src/data/writing.js';
import * as snapshots from '../src/data/projectEvidence.js';
import { metadataForPath, pageTags } from '../src/data/routeMetadata.js';
import { siteMeta } from '../src/data/siteMeta.js';

test('public inventory and role evidence are complete', () => {
  validateContent();
  assert.equal(projects.length, 5);
  // Previously published destinations must survive additions to the collection.
  for (const slug of [
    'regimpact-secure-ai-companion',
    'regimpact-human-ai-evaluation',
    'regimpact-azure-deployment',
    'policygpt-cost-10000-queries',
    'lightgbm-vs-xgboost',
    'clinical-nlp-safety-layer',
    'rag-evaluation-beyond-demo',
    'model-registry-to-fastapi',
    'resume-intelligence-multi-signal',
    'evidence-gated-rag',
    'explainable-ai-in-practice',
    'model-evaluation',
    'data-drift'
  ]) assert.ok(writingItems.some(item => item.route === '/writing/' + slug), slug);
  assert.equal(roadmap.filter(p => p.maturity === 'foundation').length, 2);
  assert.equal(roadmap.filter(p => p.maturity === 'planned').length, 2);
  assert.equal(portfolioRoles.flatMap(r => r.evidence).length, 14);
  assert.equal(PRERENDER_ROUTES.length, new Set(PRERENDER_ROUTES).size);
  assert.deepEqual(new Set(PRERENDER_ROUTES), new Set([
    '/', '/projects', '/engineering', '/writing', '/about', '/privacy', '/contact',
    ...projects.map(p => p.caseStudyUrl), ...writingItems.map(item => item.route)
  ]));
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

test('professional positioning stays distinct from employment and consistent on the static profile', () => {
  const { title, structuredData } = metadataForPath('/');
  const person = structuredData.find(item => item['@type'] === 'Person');
  assert.equal(siteMeta.headline, 'Applied AI Engineer · Software Developer');
  assert.equal(title, `${siteMeta.name} | ${siteMeta.headline}`);
  assert.equal(person.jobTitle, undefined);
  assert.equal(person.address.addressLocality, 'Edmonton');
  assert.deepEqual(person.sameAs, [siteMeta.github, siteMeta.linkedin]);
  for (const path of ['/', '/about', '/profile']) {
    const html = output(path);
    assert(html.split('<body>')[1].includes(siteMeta.headline), path);
    for (const url of person.sameAs) assert(html.includes(`href="${url}"`), path);
  }
});

test('career summaries preserve non-credit training and individual capstone scope', () => {
  for (const path of ['/', '/about']) {
    assert.match(output(path), /non-credit/i);
    assert(output(path).includes('Professional Development Certificate'));
  }
  for (const path of ['/', '/about', '/profile']) {
    const html = output(path);
    assert.match(html, /<p\b[^>]*>(?=[^<]*team)[^<]*I integrated LightGBM/i);
  }
});

test('Selected Work preserves the flagship, two supporting projects and their evidence', () => {
  const html = output('/');
  validateSelectedWork(html);
  for (const [original, replacement] of [
    ['class="showcase-lead"', 'class="showcase-pair"'],
    ['<h3>TriageAI</h3>', '<h3>ResumeIQ</h3>'],
    ['Sample regulatory deadline', 'Time saved'],
    ['No clinical validation', 'Clinically validated'],
    ['one fictional handbook', 'all customer handbooks']
  ]) {
    const invalid = html.replaceAll(original, replacement);
    assert.notEqual(invalid, html);
    assert.throws(() => validateSelectedWork(invalid), assert.AssertionError);
  }
});

test('homepage evidence links resolve to the approved prerendered destinations', () => {
  const home = output('/');
  for (const id of ['selected-work', 'explore-by-role', 'engineering-decisions', 'my-path', 'field-notes', 'contact']) {
    assert.equal(home.split(`id="${id}"`).length, 2, id);
  }
  for (const href of [
    '/engineering#staging-lifecycle', '/engineering#system-evidence', '/engineering#triageai-iam-verification',
    '/case-studies/triageai#model-evaluation-and-calibration',
    '/case-studies/product-finder-ai-agent#how-a-search-works',
    '/case-studies/policygpt-enterprise#unsupported-answer-safety',
    '/case-studies/regimpact-ai#verified-local-walkthrough'
  ]) {
    const [path, id] = href.split('#');
    assert(home.includes(`href="${href}"`), href);
    assert.equal(output(path).split(`id="${id}"`).length, 2, href);
  }
});

test('static studies include diagram styles without adding them to the homepage', () => {
  const styles = route => [...output(route).matchAll(/<link rel="stylesheet"[^>]*href="([^"]+)"/g)]
    .map(([, href]) => readFileSync('dist' + href, 'utf8')).join('\n');
  for (const { caseStudyUrl } of projects) assert.match(styles(caseStudyUrl), /\.arch-graph\b/);
  assert.doesNotMatch(styles('/'), /\.arch-graph\b/);
});

test('architecture connectors and compact destinations agree for every study', () => {
  for (const { title, caseStudyUrl } of projects) {
    const { nodes, edges } = Object.values(maps).find(map => map.title === title);
    const labels = new Map(nodes.map(([slot, , label]) => [slot, label]));
    assert.equal(labels.size, nodes.length, title);
    const page = output(caseStudyUrl);
    const graph = page.split(`aria-label="${title} system architecture">`)[1].split('</figure>')[0];
    assert.equal(graph.match(/data-slot="/g)?.length, nodes.length, title);
    assert.equal(graph.match(/data-from="/g)?.length, edges.length, title);
    for (const [from, to, label, verb] of edges) {
      assert(labels.has(from) && labels.has(to) && from !== to && label && verb, title);
      assert(graph.includes(`data-from="${from}" data-to="${to}"`), title);
      const source = graph.split(`data-slot="${from}"`)[1].split('data-slot="')[0];
      assert(source.includes(`data-to="${to}"`) && source.includes(`<b>${labels.get(to)}</b>`), title);
    }
  }
});

test('study stacks use labelled groups without duplicate chips or a second skills list', () => {
  for (const { caseStudyUrl } of projects) {
    const html = output(caseStudyUrl);
    assert.equal(html.split('id="technology-stack"').length, 2, caseStudyUrl);
    const stack = html.split('id="technology-stack"')[1].split('<h2')[0];
    const groups = [...stack.matchAll(/<dt\b[^>]*>([^<]+)<\/dt><dd\b[^>]*>(.*?)<\/dd>/gs)];
    assert(groups.length >= 5 && groups.every(group => group[2].includes('<span ')), caseStudyUrl);
    const chips = groups.flatMap(group => [...group[2].matchAll(/<span\b[^>]*>([^<]+)<\/span>/g)].map(m => m[1]));
    assert.equal(new Set(chips).size, chips.length, caseStudyUrl);
    assert.doesNotMatch(html, /Primary skills demonstrated/);
  }
});

test('TriageAI retains its corrected capstone evidence in a closed native disclosure', () => {
  const page = output('/case-studies/triageai');
  const disclosure = page.match(/<details class="arch-original capstone-original">.*?<\/details>/s)?.[0];
  assert.match(disclosure, /<summary>Original capstone architecture/);
  assert.match(disclosure, /ESI 1\/2.*triggered safety rule sets ESI 2/s);
  assert.match(disclosure, /aria-label="Expand TriageAI design diagram".*13-system-architecture\.png/s);
  assert(page.indexOf('TriageAI system architecture') < page.indexOf(disclosure));
});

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

for (const [name, patch, error] of [
  ['duplicate article slug', { slug: writingItems[1].slug }, /duplicate slug/],
  ['duplicate article route', { route: writingItems[1].route }, /duplicate route/],
  ['duplicate summary', { description: writingItems[1].description }, /duplicate description/],
  ['missing article category', { tags: [] }, /incomplete article/],
  ['invalid case reference', { projects: ['unknown'] }, /unknown article project/],
  ['impossible publication day', { datePublished: '2026-02-30' }, /invalid article date/],
  ['backdated revision', { datePublished: '2026-07-02', dateModified: '2026-07-01' }, /predates/]
]) {
  test('rejects ' + name, () => assert.throws(() => validateContent({ articles: first(writingItems, patch) }), error));
}

test('static links resolve against the destination document, including cross-page fragments', () => {
  const pages = href => new Map([
    ['/', '<a href="' + href + '">Read</a><p id="local"></p>'],
    ['/writing/test', '<h2 id="target"></h2>']
  ]);
  validateLinks(pages('/writing/test#target'));
  assert.throws(() => validateLinks(pages('/writing/unknown')), /unknown page/);
  assert.throws(() => validateLinks(pages('/writing/test#local')), /missing fragment/);
});

test('article summaries, dates, author, section links and case references survive prerendering', () => {
  for (const item of writingItems) {
    const html = output(item.route);
    const body = html.split('<article class="prose-ai">')[1].split('</article>')[0];
    const data = metadataForPath(item.route).structuredData[0];
    assert.equal(data.headline, item.title);
    assert.equal(data.publisher.name, siteMeta.name);
    assert.equal(data.author.name, siteMeta.name);
    assert.equal(data.datePublished, item.datePublished);
    assert.equal(data.dateModified, item.dateModified);
    for (const text of [data.description, data.headline, data.author.name, item.meta, data.articleSection]) {
      assert.ok(body.includes(text), item.slug + ' missing ' + text);
    }
    const ids = [...body.matchAll(/<h2 id="([^"]+)"/g)].map(m => m[1]);
    assert.ok(ids.length && ids.length === new Set(ids).size, item.slug);
    assert.deepEqual([...body.matchAll(/href="#([^"]+)"/g)].map(m => m[1]), ids);
    for (const id of item.projects) {
      assert.ok(body.includes('href="' + projects.find(p => p.slug === id).caseStudyUrl + '"'));
    }
  }
});

test('Field Notes and archive link to their registered articles in order', () => {
  const links = html => [...html.matchAll(/href="\/writing\/([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(links(output('/').split('id="field-notes"')[1].split('</section>')[0]), fieldNotes.map(n => n.slug));
  assert.deepEqual(links(output('/writing')), writingItems.map(n => n.slug));
});

test('article results use shared snapshots with their limits', () => {
  const { holdout, checker, walkthrough, registry, staging } = snapshots;
  for (const [slug, scope, ...facts] of [
    ['rag-evaluation-beyond-demo', 'fictional', holdout.passed, holdout.declined],
    ['resume-intelligence-multi-signal', 'synthetic', checker.blocked, checker.falsePositives],
    ['product-finder-agent-constraints', 'repeats', walkthrough.conversations, walkthrough.turns],
    ['lightgbm-vs-xgboost', 'SAIT', registry.accuracy, registry.testSize, registry.weightedF1],
    ['regimpact-azure-deployment', 'staging', staging.date, staging.url]
  ]) {
    const body = output('/writing/' + slug).split('<article class="prose-ai">')[1].split('</article>')[0];
    const source = readFileSync('src/content/writing/' + slug + '.mdx', 'utf8');
    assert.ok(body.includes(scope), slug);
    for (const fact of facts) {
      assert.ok(body.includes(fact) && !source.includes(fact), slug + ' must reference ' + fact);
    }
  }
});

test('every published study offers a static walkthrough independent of service availability', () => {
  const home = output('/');
  const work = output('/projects');
  for (const project of projects) {
    const page = output(project.caseStudyUrl);
    const href = 'href="' + walkthroughUrl(project) + '"';
    assert.ok(work.includes(href) && page.includes(href), project.title);
    if (project.homepage.order) assert.ok(home.includes(href), project.title);
    assert.equal(page.split('id="' + project.walkthroughId + '"').length, 2);
    const section = page.split('id="' + project.walkthroughId + '"')[1].split('<h2')[0];
    assert.match(section, /<details[^>]*><summary[^>]*>[^<]+\?<\/summary>/);
    assert.match(section, /href="https:\/\/github.com\/chintan-02\/[^"]+\/blob\/[a-f0-9]{40}\/[^"]+test_/);
    if (project.previewUrl) {
      assert.ok(section.includes(project.previewUrl) && section.includes('unavailable'));
      assert.ok(!home.includes(project.previewUrl) && !work.includes(project.previewUrl));
    }
    for (const html of [home, work, page]) {
      assert.doesNotMatch(html, /Live demo|Try (the )?demo|Open demo|VideoObject|<iframe\b|<video\b/i);
    }
  }
});

test('walkthrough evidence distinguishes observed screens, fixtures and decision authority', () => {
  for (const [slug, facts] of [
    ['regimpact-ai', ['REG-IR-01', 'HTTP 403', 'mapping_decision.deferred', 'SQLite', '24 hours']],
    ['triageai', ['ESI 3', 'ESI 2', 'ESI 5', 'safety_rule_override', 'synthetic', 'SAIT']],
    ['policygpt-enterprise', ['page 12', 'password manager', 'citation-only', 'fictional']],
    ['resumeiq', ['Contributed to deploying', 'Led the deployment', 'candidate’s approval', 'synthetic']],
    ['product-finder-ai-agent', ['$100', '$115', '$130', 'Summit', 'no Gemini request']]
  ]) {
    const html = output('/case-studies/' + slug);
    for (const fact of facts) assert.ok(html.includes(fact), slug + ' missing ' + fact);
  }
});

test('rejects missing walkthroughs and unsafe or premature preview destinations', () => {
  assert.throws(() => validateContent({ studies: first(projects, { walkthroughId: '' }) }), /walkthrough target/);
  assert.throws(() => validateContent({ studies: first(projects, { previewUrl: 'http:\/\/example.org/' }) }), /preview URL/);
  for (const patch of [{ previewUrl: 'https:\/\/example.org/' }, { walkthroughId: 'planned' }]) {
    assert.throws(() => validateContent({ upcoming: first(roadmap, patch) }), /unpublished route/);
  }
});

test('rejects links to unrelated notes and credential-bearing previews', () => {
  assert.throws(() => validateContent({ studies: first(projects, { writingUrl: '/writing/lightgbm-vs-xgboost' }) }),
    /unrelated project article/);
  assert.throws(() => validateContent({ studies: first(projects, { previewUrl: 'https://user@example.org/' }) }),
    /invalid preview URL/);
});

test('release inventory excludes private files, unpublished MDX and source maps', () => {
  validateOutputPaths(['.well-known/security.txt', 'images/project.webp', 'writing/index.html']);
  for (const path of ['notes.mdx', 'drafts/index.html', '.agents/report.html', '.env.local', 'assets/main.js.map']) {
    assert.throws(() => validateOutputPaths([path]), /unexpected private/);
  }
});

test('rejects unsafe protocols in rendered links', () => {
  assert.throws(() => validateLinks(new Map([['/', '<a href="javascript:void(0)">invalid</a>']])), /unsafe link/);
});
