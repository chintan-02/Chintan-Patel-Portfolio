import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { catalogProjects, projects, selectedProjects } from '../src/data/projects.js';
import { areas, details, roadmap } from '../src/data/portfolioMap.js';
import { portfolioRoles, roleEvidence } from '../src/data/roleEvidence.js';
import { writingItems } from '../src/data/writing.js';
import * as snapshots from '../src/data/projectEvidence.js';

const publicFiles = folder => readdirSync(new URL('../src/content/' + folder, import.meta.url))
  .filter(file => file.endsWith('.mdx')).sort();

function unique(items, field) {
  const values = items.map(item => item[field]);
  assert(values.every(Boolean), 'missing ' + field);
  assert.equal(new Set(values).size, values.length, 'duplicate ' + field);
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
  unique(roles, 'id');
  for (const item of [...all, ...articles]) {
    assert(/^[a-z0-9-]+$/.test(item.slug), 'invalid slug ' + item.slug);
    assert(!item.draft && !item.private && item.published !== false &&
      (!item.visibility || item.visibility === 'public'), 'non-public record ' + item.slug);
  }
  const routes = new Set(['/engineering', ...articles.map(a => a.route), ...studies.map(s => s.caseStudyUrl)]);
  const validLink = href => typeof href === 'string' &&
    (/^https:\/\/[^/\s]+\//.test(href) || routes.has(href.split('#')[0]));
  for (const item of studies) {
    assert.equal(item.maturity, 'study');
    assert(item.contribution && item.seo?.title && item.seo.description && validLink(item.githubUrl), item.slug);
    assert.equal(item.caseStudyUrl, '/case-studies/' + (item.slug === 'policygpt' ? 'policygpt-enterprise' : item.slug));
    if (item.writingUrl) assert(validLink(item.writingUrl), item.writingUrl);
  }
  for (const item of upcoming) {
    assert(['foundation', 'planned'].includes(item.maturity) && item.summary, 'invalid roadmap ' + item.slug);
    assert(!item.caseStudyUrl && !item.liveUrl && !item.featured && !item.homepage, 'unpublished route ' + item.slug);
  }
  for (const item of articles) {
    assert.equal(item.route, '/writing/' + item.slug);
    assert(item.title && item.description, item.slug);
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
