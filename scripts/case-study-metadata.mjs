import { projects } from '../src/data/projects.js';
import { writingItems } from '../src/data/writing.js';

export const SITE_URL = 'https://chintanpatel.dev';

// The standalone /profile/ page is copied verbatim by Vite.
export const PRERENDER_ROUTES = [
  '/', '/projects', '/engineering', '/writing', '/about', '/contact', '/privacy',
  ...projects.filter(project => project.caseStudyUrl).map(project => project.caseStudyUrl),
  ...writingItems.map(item => item.route)
];

export const CASE_STUDY_ROUTES = [
  {
    route: '/case-studies/product-finder-ai-agent',
    output: 'dist/case-studies/product-finder-ai-agent/index.html',
    title: 'Product Finder AI Agent | Chintan Patel',
    description: 'A conversational catalogue search with Google ADK, Gemini, validated filter updates, FastAPI, and a verified Cloud Run walkthrough.',
    canonical: `${SITE_URL}/case-studies/product-finder-ai-agent`,
    robots: 'index, follow',
    ogType: 'article',
    image: `${SITE_URL}/images/case-studies/product-finder/search-home.webp`,
    imageWidth: '1280',
    imageHeight: '710',
    imageType: 'image/webp',
    imageAlt: 'Product Finder search interface and example queries',
    twitterCard: 'summary_large_image'
  },
  {
    route: '/engineering',
    output: 'dist/engineering/index.html',
    title: 'Engineering Decisions | Chintan Patel',
    description: 'Documented AI-assisted engineering: RegImpact code-review decisions and a TriageAI smoke test that exposed an incomplete authentication recommendation.',
    canonical: `${SITE_URL}/engineering`,
    robots: 'index, follow',
    ogType: 'website',
    image: `${SITE_URL}/portfolio-practical-ai-v2.jpg`,
    imageWidth: '1200',
    imageHeight: '630',
    imageType: 'image/jpeg',
    imageAlt: 'Chintan Patel — applied AI engineering and full-stack AI systems',
    twitterCard: 'summary_large_image'
  },
  {
    route: '/case-studies/regimpact-ai',
    output: 'dist/case-studies/regimpact-ai/index.html',
    title: 'RegImpact AI | Regulatory Change & Controls Assurance Case Study',
    description:
      'RegImpact AI case study covering evidence-linked regulatory change detection, hybrid retrieval, control mapping, human approval, asynchronous processing, observability, infrastructure as code, and a verified Azure staging release.',
    canonical: `${SITE_URL}/case-studies/regimpact-ai`,
    robots: 'index, follow',
    ogType: 'article',
    image: `${SITE_URL}/portfolio-practical-ai-v2.jpg`,
    imageWidth: '1200',
    imageHeight: '630',
    imageType: 'image/jpeg',
    imageAlt: 'RegImpact AI regulatory change and controls assurance engineering case study',
    twitterCard: 'summary_large_image'
  },
  {
    route: '/case-studies/triageai',
    output: 'dist/case-studies/triageai/index.html',
    title: 'TriageAI — Clinical Intake & ESI Care Routing | Chintan Patel',
    description:
      'Live educational ML demo with a 273-feature LightGBM model, review-first clinical NLP, Cloud Run, PostgreSQL, private PDF reports, workspace isolation and verified operational alerts.',
    canonical: `${SITE_URL}/case-studies/triageai`,
    robots: 'index, follow',
    ogType: 'article',
    image: `${SITE_URL}/images/case-studies/triageai/01-command-center.png`,
    imageWidth: '2944',
    imageHeight: '1428',
    imageType: 'image/png',
    imageAlt:
      'TriageAI clinical intake command center and review-first ESI care-routing workflow',
    twitterCard: 'summary_large_image'
  },
  {
    route: '/case-studies/policygpt-enterprise',
    output: 'dist/case-studies/policygpt-enterprise/index.html',
    title: 'PolicyGPT Enterprise | Evidence-Gated Policy RAG Case Study',
    description:
      'Production-style policy RAG case study with FastAPI, Next.js, PostgreSQL, ChromaDB, evidence gating, page-level citations, confidence diagnostics, controlled evaluation, and Docker Compose.',
    canonical: `${SITE_URL}/case-studies/policygpt-enterprise`,
    robots: 'index, follow',
    ogType: 'article',
    image: `${SITE_URL}/images/case-studies/policygpt/01-policygpt-citation-backed-answer.png`,
    imageWidth: '1600',
    imageHeight: '815',
    imageType: 'image/png',
    imageAlt:
      'PolicyGPT Enterprise evidence-backed policy answer with confidence diagnostics and page-level citations',
    twitterCard: 'summary_large_image'
  },
  {
    route: '/case-studies/resumeiq',
    output: 'dist/case-studies/resumeiq/index.html',
    title: 'ResumeIQ — Evidence-Grounded Resume Tailoring | Chintan Patel',
    description:
      'ResumeIQ maps job requirements to exact evidence and checks drafted resume bullets for unsupported claims.',
    canonical: `${SITE_URL}/case-studies/resumeiq`,
    robots: 'index, follow',
    ogType: 'article',
    image: `${SITE_URL}/images/case-studies/resumeiq/og-resumeiq.png`,
    imageWidth: '1200',
    imageHeight: '630',
    imageType: 'image/png',
    imageAlt: 'ResumeIQ fit map and highlighted resume evidence',
    twitterCard: 'summary_large_image'
  }
];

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
