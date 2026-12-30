import { projects } from '../src/data/projects.js';
import { writingItems } from '../src/data/writing.js';
import { metadataForPath } from '../src/data/routeMetadata.js';
import { siteMeta } from '../src/data/siteMeta.js';

export const SITE_URL = siteMeta.portfolio.replace(/\/$/, '');

// The standalone /profile/ page is copied verbatim by Vite.
export const PRERENDER_ROUTES = [
  '/', '/projects', '/engineering', '/writing', '/about', '/contact', '/privacy',
  ...projects.filter(project => project.caseStudyUrl).map(project => project.caseStudyUrl),
  ...writingItems.map(item => item.route)
];

// Retain the six intermediate shells, with no separate SEO overrides.
export const CASE_STUDY_ROUTES = ['/engineering', ...projects.map(p => p.caseStudyUrl)]
  .map(route => ({ route, output: 'dist' + route + '/index.html', ...metadataForPath(route) }));

export const REQUIRED_META_FIELDS = [
  { kind: 'title', key: 'title', expected: (route) => route.title },
  { kind: 'meta-name', key: 'description', expected: (route) => route.description },
  { kind: 'canonical', key: 'canonical', expected: (route) => route.canonical },
  { kind: 'meta-name', key: 'robots', expected: (route) => route.robots },
  { kind: 'meta-property', key: 'og:title', expected: (route) => route.title },
  {
    kind: 'meta-property',
    key: 'og:description',
    expected: (route) => route.description
  },
  { kind: 'meta-property', key: 'og:type', expected: (route) => route.ogType },
  { kind: 'meta-property', key: 'og:url', expected: (route) => route.canonical },
  { kind: 'meta-property', key: 'og:image', expected: (route) => route.image },
  {
    kind: 'meta-property',
    key: 'og:image:width',
    expected: (route) => route.imageWidth
  },
  {
    kind: 'meta-property',
    key: 'og:image:height',
    expected: (route) => route.imageHeight
  },
  {
    kind: 'meta-property',
    key: 'og:image:type',
    expected: (route) => route.imageType
  },
  {
    kind: 'meta-property',
    key: 'og:image:alt',
    expected: (route) => route.imageAlt
  },
  {
    kind: 'meta-name',
    key: 'twitter:card',
    expected: (route) => route.twitterCard
  },
  { kind: 'meta-name', key: 'twitter:title', expected: (route) => route.title },
  {
    kind: 'meta-name',
    key: 'twitter:description',
    expected: (route) => route.description
  },
  { kind: 'meta-name', key: 'twitter:image', expected: (route) => route.image },
  {
    kind: 'meta-name',
    key: 'twitter:image:alt',
    expected: (route) => route.imageAlt
  }
];
