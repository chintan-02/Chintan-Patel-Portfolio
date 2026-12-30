import assert from 'node:assert/strict';
import test from 'node:test';
import { portfolioRoles, roleEvidence } from '../src/data/roleEvidence.js';
import { projects } from '../src/data/projects.js';
import { metadataForPath } from '../src/data/routeMetadata.js';
import { siteMeta } from '../src/data/siteMeta.js';
import { resolveSelection, selectionPath, shareUrl } from '../src/lib/roleSelection.js';

for (const role of portfolioRoles) {
  test(role.id + ' defaults to its first skill', () => {
    assert.deepEqual(resolveSelection('?role=' + role.id), { role, skill: role.evidence[0] });
  });

  for (const skill of role.evidence) {
    test(role.id + '/' + skill + ' survives a query update and clean share', () => {
      const path = selectionPath(role, skill, '?utm_source=mail&ref=a&ref=b&role=old&skill=x&skill=y');
      const url = new URL(path, 'http://localhost:5173');
      assert.deepEqual(resolveSelection(url.search), { role, skill });
      assert.deepEqual(url.searchParams.getAll('ref'), ['a', 'b']);
      assert.equal(url.searchParams.get('utm_source'), 'mail');
      assert.equal(url.hash, '#explore-by-role');
      const copy = shareUrl(role, skill);
      assert.equal(copy, siteMeta.portfolio + '?role=' + role.id + '&skill=' + skill + '#explore-by-role');
      assert.equal(new URL(copy).origin, 'https://chintanpatel.dev');
      assert.equal(metadataForPath(url.pathname).canonical, siteMeta.portfolio);
      const project = projects.find(p => p.slug === roleEvidence[skill].projectSlug);
      assert.equal(metadataForPath(project.caseStudyUrl).ogType, 'article');
    });
  }
}

test('missing, empty, repeated and invalid roles discard any orphan skill', () => {
  for (const search of ['', '?utm_source=mail', '?skill=tools', '?role=&skill=hybrid',
    '?role=unknown&skill=tools', '?role=constructor', '?role=__proto__&skill=access',
    '?role=python-backend&role=applied-ml&skill=delivery', '?role=full-stack-ai&role=full-stack-ai']) {
    assert.deepEqual(resolveSelection(search), { role: portfolioRoles[0], skill: 'retrieval' });
  }
});

test('invalid, duplicate and cross-role skills preserve the valid role only', () => {
  const role = portfolioRoles.find(item => item.id === 'python-backend');
  for (const skill of ['', 'obsolete', 'matching', 'toString', 'access&skill=delivery', 'access&skill=access']) {
    assert.deepEqual(resolveSelection('?role=python-backend&skill=' + skill), { role, skill: 'backend' });
  }
});
