import { portfolioRoles } from '../data/roleEvidence.js';
import { siteMeta } from '../data/siteMeta.js';

export const explorerHash = '#explore-by-role';

// Reject ambiguous parameters. A skill is meaningful only within a valid role.
export function resolveSelection(search) {
  const params = new URLSearchParams(search);
  const roles = params.getAll('role');
  const skills = params.getAll('skill');
  const match = roles.length === 1 && portfolioRoles.find(item => item.id === roles[0]);
  const role = match || portfolioRoles[0];
  const skill = match && skills.length === 1 && role.evidence.includes(skills[0])
    ? skills[0]
    : role.evidence[0];
  return { role, skill };
}

export function selectionPath(role, skill, search = '') {
  const params = new URLSearchParams(search);
  params.set('role', role.id);
  params.set('skill', skill);
  return '/?' + params + explorerHash;
}

export function shareUrl(role, skill) {
  return new URL(selectionPath(role, skill), siteMeta.portfolio).href;
}
