import { projects } from './projects.js';

// Delivery states are project-specific; do not call every project cloud deployed.
export const proof = [
  { value: String(projects.filter(p => p.walkthroughId).length), label: 'project walkthroughs' },
  { value: 'Azure + GCP', label: 'cloud delivery' },
  { value: 'Open to work', label: 'across Canada' }
];
