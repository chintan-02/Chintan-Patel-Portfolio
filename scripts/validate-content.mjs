import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { catalogProjects, projects, selectedProjects } from '../src/data/projects.js';
import { areas, details, roadmap } from '../src/data/portfolioMap.js';
import { portfolioRoles, roleEvidence } from '../src/data/roleEvidence.js';
import { fieldNotes, writingItems } from '../src/data/writing.js';
import * as snapshots from '../src/data/projectEvidence.js';

const publicFiles = folder => readdirSync(new URL('../src/content/' + folder, import.meta.url))
  .filter(file => file.endsWith('.mdx')).sort();

function unique(items, field) {
  const values = items.map(item => item[field]);
  assert(values.every(Boolean), 'missing ' + field);
  assert.equal(new Set(values).size, values.length, 'duplicate ' + field);
}

function publicUrl(value) {
  if (typeof value !== 'string' || !/^https:\/\/[^/\s]+\//.test(value) || !URL.canParse(value)) return false;
  const url = new URL(value);
  return !url.username && !url.password;
}

// Check the rendered articles in isolation. The same projects also appear in role evidence.
export function validateSelectedWork(html) {
  const section = html.match(/<section\b[^>]*id="selected-work"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert(section, 'missing Selected Work section');
  const cards = [...section.matchAll(/<article\b([^>]*)>([\s\S]*?)<\/article>/g)];
  const selection = selectedProjects(projects);
  assert.deepEqual(selection.map(p => p.slug), ['regimpact-ai', 'triageai', 'policygpt']);
  assert.equal(cards.length, selection.length, 'incorrect Selected Work count');

  const { passed, declined } = snapshots.holdout;
  const qualifications = {
    'regimpact-ai': ['Authorized humans decide.', 'Sample regulatory deadline', 'synthetic walkthrough',
      'recorded locally', 'Azure staging', 'token-overlap rule'],
    triageai: ['SAIT team', 'LightGBM', 'Separate safety rules', 'ESI 2', 'Clinicians can override',
      'Educational use only', 'No clinical validation', 'Use synthetic data', 'availability is unverified'],
    policygpt: [passed + ' local holdout cases', declined + ' unsupported questions',
      'one fictional handbook', 'Enterprise performance is unverified']
  };
  selection.forEach(({ slug, title, homepage, homepageVisual, caseStudyUrl, githubUrl }, index) => {
    const [, attributes, body] = cards[index];
    const layout = index === 0 ? 'showcase-lead' : 'showcase-pair';
    assert(attributes.includes(`class="${layout}"`), `incorrect hierarchy for ${slug}`);
    const heading = body.indexOf(`<h3>${title}</h3>`);
    assert(heading >= 0 && heading < body.indexOf('<img '), `missing or misplaced title for ${slug}`);
    assert(body.includes(`src="${homepageVisual.src}"`), `incorrect capture for ${slug}`);
    for (const url of [caseStudyUrl, githubUrl]) assert(body.includes(`href="${url}"`), `missing ${url}`);
    const text = body.replace(/<[^>]*>/g, '');
    for (const fact of [homepage.status, ...qualifications[slug]]) {
      assert(text.includes(fact), `${slug} missing ${fact}`);
    }
    if (slug === 'regimpact-ai') {
      assert(text.includes('Sample regulatory deadline ' + homepage.metrics[0].value), 'unqualified sample deadline');
      assert(body.includes('href="/engineering#staging-lifecycle"'), 'missing staging evidence');
    }
  });
}

// The MDX directories and data collections are publication allowlists. Drafts live outside them.
export function validateContent({
  studies = projects, upcoming = roadmap, articles = writingItems, groups = areas,
  dialogs = details, roles = portfolioRoles, evidence = roleEvidence, sources = snapshots
} = {}) {
  const all = [...studies, ...upcoming];
  unique(all, 'slug');
  unique(all, 'title');
  unique(studies, 'caseStudyUrl');
  unique(studies, 'study');
  unique(articles, 'slug');
  unique(articles, 'route');
  unique(articles, 'title');
  unique(articles, 'description');
  unique(fieldNotes, 'slug');
  assert.equal(fieldNotes.length, 3);
  for (const note of fieldNotes) {
    assert(note.summary && articles.some(item => item.slug === note.slug), 'invalid Field Note');
  }
  unique(roles, 'id');
  for (const item of [...all, ...articles]) {
    assert(/^[a-z0-9-]+$/.test(item.slug), 'invalid slug ' + item.slug);
    assert(!item.draft && !item.private && item.published !== false &&
      (!item.visibility || item.visibility === 'public'), 'non-public record ' + item.slug);
  }
  const routes = new Set(['/engineering', ...articles.map(a => a.route), ...studies.map(s => s.caseStudyUrl)]);
  const validLink = href => typeof href === 'string' &&
    (publicUrl(href) || routes.has(href.split('#')[0]));
  for (const item of studies) {
    assert.equal(item.maturity, 'study');
    assert(item.contribution && item.seo?.title && item.seo.description && validLink(item.githubUrl), item.slug);
    assert.equal(item.caseStudyUrl, '/case-studies/' + (item.slug === 'policygpt' ? 'policygpt-enterprise' : item.slug));
    assert(/^[a-z0-9-]+$/.test(item.walkthroughId ?? ''), 'missing walkthrough target ' + item.slug);
    if (item.previewUrl !== undefined) assert(publicUrl(item.previewUrl), 'invalid preview URL');
    if (item.writingUrl) {
      const article = articles.find(a => a.route === item.writingUrl.split('#')[0]);
      assert(article?.projects?.includes(item.slug), 'unrelated project article ' + item.slug);
    }
  }
  for (const item of upcoming) {
    assert(['foundation', 'planned'].includes(item.maturity) && item.summary, 'invalid roadmap ' + item.slug);
    assert(!item.caseStudyUrl && !item.liveUrl && !item.previewUrl && !item.walkthroughId && !item.featured && !item.homepage, 'unpublished route ' + item.slug);
  }
  for (const item of articles) {
    assert.equal(item.route, '/writing/' + item.slug);
    assert(item.title.trim() && item.description.trim() && item.tags?.length &&
      item.tags.every(tag => tag.trim()), 'incomplete article ' + item.slug);
    assert(item.projects?.length && item.projects.every(id => studies.some(study => study.slug === id)),
      'unknown article project ' + item.slug);
    for (const date of [item.datePublished, item.dateModified]) {
      if (date !== undefined) assert(/^\d{4}-\d{2}-\d{2}$/.test(date) &&
        new Date(date).toISOString().startsWith(date), 'invalid article date');
    }
    if (item.datePublished && item.dateModified) {
      assert(item.datePublished <= item.dateModified, 'article revision predates publication');
    }
  }
  assert.deepEqual(publicFiles('case-studies'), studies.map(p => p.study + '.mdx').sort(), 'study MDX mismatch');
  assert.deepEqual(publicFiles('writing'), articles.map(a => a.slug + '.mdx').sort(), 'article MDX mismatch');
  const home = selectedProjects(studies);
  unique(home.map(p => p.homepage), 'order');
  unique(catalogProjects(studies), 'featuredOrder');
  for (const p of home) {
    assert(p.homepageVisual?.src && p.homepageVisual.alt && p.homepage.scope &&
      p.homepage.stack?.length && p.homepage.metrics?.length, 'incomplete selection ' + p.slug);
  }
  const keys = all.map(p => p.slug).sort();
  assert.deepEqual(groups.flatMap(g => g.entries).sort(), keys, 'map membership');
  assert.deepEqual(Object.keys(dialogs).sort(), keys, 'dialog membership');
  for (const item of all) {
    const dialog = dialogs[item.slug];
    assert(dialog.problem && dialog.decision && dialog.limit, 'missing scope ' + item.slug);
    if (item.maturity !== 'planned') assert(dialog.links?.length, 'missing evidence ' + item.slug);
    for (const [label, url] of dialog.links ?? []) assert(label && validLink(url), 'invalid source ' + item.slug);
  }
  for (const key of Object.keys(snapshots)) {
    assert(validLink(sources[key]?.url), 'missing source ' + key);
  }
  // Approval covers these qualified results together. Reject a stale projection or lost caveat.
  const { holdout, checker, registry, walkthrough, staging } = sources;
  const policy = studies.find(p => p.slug === 'policygpt');
  assert(policy.homepage.metrics.some(m => m.value === holdout.passed) &&
    policy.metrics.some(m => m.value === holdout.passed) &&
    policy.proofStrip.some(line => line.includes(holdout.passed)), 'conflicting holdout result');
  for (const [key, values] of [
    ['retrieval', [holdout.passed, holdout.declined]],
    ['claimChecking', [checker.blocked, checker.falsePositives]],
    ['tools', [walkthrough.conversations, walkthrough.turns]],
    ['evaluation', [registry.macroF1, registry.esi5F1, registry.downgrade]]
  ]) {
    const record = evidence[key];
    for (const value of values) {
      assert(value && record.proof.includes(value), 'conflicting role result ' + key);
      if (key !== 'evaluation') assert(dialogs[record.projectSlug].limit.includes(value), 'conflicting dialog ' + key);
    }
  }
  assert(dialogs['regimpact-ai'].links.some(([, url]) => url === staging.url), 'staging source mismatch');
  for (const role of roles) {
    assert.equal(new Set(role.evidence).size, role.evidence.length, 'duplicate path ' + role.id);
    for (const key of role.evidence) {
      const record = evidence[key];
      const project = studies.find(p => p.slug === record?.projectSlug);
      assert(project, 'unknown project for ' + key);
      assert(record.boundary && record.proof && validLink(record.evidenceUrl ?? project.githubUrl), 'missing evidence ' + key);
      if (record.writingUrl) assert(validLink(record.writingUrl), record.writingUrl);
    }
  }
}
