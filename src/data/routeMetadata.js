import { projects } from './projects.js';
import { siteMeta } from './siteMeta.js';
import { writingItems } from './writing.js';

const BASE_URL = siteMeta.portfolio.replace(/\/$/, '');
const PERSON_ID = `${BASE_URL}/#person`;
const WEBSITE_ID = `${BASE_URL}/#website`;
const CARD_ALT = 'Chintan Patel, Applied AI Engineer. From possibility to practical AI.';

const DEFAULT_IMAGE = {
  path: '/portfolio-practical-ai-v2.jpg',
  width: 1200,
  height: 630
};

const HOME_DESCRIPTION =
  "Chintan Patel is a software developer in Edmonton, Alberta. Explore Python and FastAPI projects in document retrieval, machine learning and human review.";
const PROJECTS_DESCRIPTION =
  'Explore Chintan Patel’s Python and FastAPI projects, from machine learning and retrieval with citations to agent tools. See evaluation results and limitations.';
const CASE_STUDIES_DESCRIPTION =
  'Full system breakdowns covering problem framing, data pipelines, model decisions, evaluation, deployment architecture, limitations, and next engineering steps.';
const WRITING_DESCRIPTION =
  'Read Chintan Patel’s technical notes on agent authorization, machine learning evaluation, retrieval with citations and cloud deployment.';
const ABOUT_DESCRIPTION =
  'Meet Chintan Patel, a software developer in Edmonton. Read about his web development experience, AI studies at SAIT and work on a team capstone.';
const CONTACT_DESCRIPTION =
  'Contact Chintan Patel in Edmonton about applied AI, Python backend, full-stack AI and software development roles across Canada.';
const PRIVACY_DESCRIPTION =
  'How this portfolio handles hosting requests, theme preferences, shareable links, Google Fonts, email and the public Resume.';
const NOT_FOUND_DESCRIPTION =
  'The requested portfolio page could not be found. Use the site navigation to return to available projects, case studies, and technical writing.';

function absoluteUrl(path) {
  return `${BASE_URL}${path === '/' ? '/' : path}`;
}

function imageMetadata(image = DEFAULT_IMAGE) {
  return {
    image: absoluteUrl(image.path),
    imageWidth: image.width,
    imageHeight: image.height
  };
}

function personReference() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: siteMeta.name,
    url: absoluteUrl('/')
  };
}

function breadcrumb(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

function homeStructuredData() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      '@id': `${BASE_URL}/#profile-page`,
      name: `${siteMeta.name} | ${siteMeta.headline}`,
      url: absoluteUrl('/'),
      mainEntity: { '@id': PERSON_ID },
      isPartOf: { '@id': WEBSITE_ID }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': PERSON_ID,
      name: siteMeta.name,
      description: 'Software developer in Edmonton building Python APIs and applied AI projects with human review.',
      url: absoluteUrl('/'),
      sameAs: [siteMeta.github, siteMeta.linkedin],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Edmonton',
        addressRegion: 'Alberta',
        addressCountry: 'Canada'
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: 'Chintan Patel Portfolio',
      url: absoluteUrl('/'),
      publisher: { '@id': PERSON_ID }
    }
  ];
}

function caseStudyMetadata(project) {
  const canonicalPath = project.caseStudyUrl;
  const canonical = absoluteUrl(canonicalPath);
  const { title, description, imageAlt, image: path, width, height, type } = project.seo;
  const image = imageMetadata(path ? { path, width, height } : DEFAULT_IMAGE);

  return {
    title,
    imageAlt: imageAlt ?? CARD_ALT,
    imageType: type ?? 'image/jpeg',
    description,
    canonical,
    ogType: 'article',
    ...image,
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: project.title,
        description,
        author: personReference(),
        url: canonical,
        image: image.image
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Work', path: '/projects' },
        { name: project.title, path: canonicalPath }
      ])
    ]
  };
}

function articleMetadata(article) {
  const canonical = absoluteUrl(article.route);
  const image = imageMetadata();

  return {
    title: `${article.title} | Chintan Patel`,
    description: article.description,
    canonical,
    ogType: 'article',
    ...image,
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: article.title,
        publisher: personReference(),
        articleSection: article.tags[0],
        description: article.description,
        ...(article.datePublished ? { datePublished: article.datePublished } : {}),
        ...(article.dateModified ? { dateModified: article.dateModified } : {}),
        author: personReference(),
        mainEntityOfPage: canonical,
        url: canonical,
        image: image.image
      },
      breadcrumb([
        { name: 'Home', path: '/' },
        { name: 'Writing', path: '/writing' },
        { name: article.title, path: article.route }
      ])
    ]
  };
}

function resolvePage(pathname) {
  const path = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  const image = imageMetadata();

  if (path === '/') {
    return {
      title: `${siteMeta.name} | ${siteMeta.headline}`,
      description: HOME_DESCRIPTION,
      canonical: absoluteUrl('/'),
      ...image,
      structuredData: homeStructuredData()
    };
  }

  const staticPages = {
    '/projects': {
      title: 'Applied AI Projects | Chintan Patel',
      description: PROJECTS_DESCRIPTION
    },
    '/case-studies': {
      title: 'AI Engineering Case Studies | Chintan Patel',
      description: CASE_STUDIES_DESCRIPTION
    },
    '/engineering': {
      title: 'Engineering Decisions | Chintan Patel',
      description: 'Documented AI-assisted engineering: RegImpact code-review decisions and a TriageAI smoke test that exposed an incomplete authentication recommendation.'
    },
    '/writing': {
      title: 'Technical Writing | Chintan Patel',
      description: WRITING_DESCRIPTION
    },
    '/about': {
      title: `About ${siteMeta.name} | ${siteMeta.headline}`,
      description: ABOUT_DESCRIPTION
    },
    '/contact': {
      title: 'Contact Chintan Patel | AI and Software Development',
      description: CONTACT_DESCRIPTION
    },
    '/privacy': {
      title: 'Privacy | Chintan Patel Portfolio',
      description: PRIVACY_DESCRIPTION
    }
  };

  if (staticPages[path]) {
    return {
      ...staticPages[path],
      canonical: absoluteUrl(path),
      ...image,
      structuredData: []
    };
  }

  const canonicalCasePath =
    path === '/case-studies/policygpt' ? '/case-studies/policygpt-enterprise' : path;
  const project = projects.find((item) => item.caseStudyUrl === canonicalCasePath);
  if (project) return caseStudyMetadata(project);

  const article = writingItems.find((item) => item.route === path);
  if (article) return articleMetadata(article);

  return {
    title: 'Page Not Found | Chintan Patel Portfolio',
    description: NOT_FOUND_DESCRIPTION,
    canonical: absoluteUrl(path),
    robots: 'noindex, nofollow',
    ...image,
    structuredData: []
  };
}

export function metadataForPath(pathname) {
  const page = resolvePage(pathname);
  return {
    robots: 'index, follow',
    ogType: 'website',
    imageType: 'image/jpeg',
    imageAlt: CARD_ALT,
    twitterCard: 'summary_large_image',
    ...page
  };
}

// The prerenderer and browser must replace the same fields on every route.
export function pageTags(page) {
  return [
    ['name', 'description', page.description], ['name', 'robots', page.robots],
    ['property', 'og:site_name', 'Chintan Patel Portfolio'], ['property', 'og:locale', 'en_CA'],
    ['property', 'og:title', page.title], ['property', 'og:description', page.description],
    ['property', 'og:type', page.ogType], ['property', 'og:url', page.canonical],
    ['property', 'og:image', page.image], ['property', 'og:image:width', page.imageWidth],
    ['property', 'og:image:height', page.imageHeight], ['property', 'og:image:type', page.imageType],
    ['property', 'og:image:alt', page.imageAlt],
    ['name', 'twitter:card', page.twitterCard], ['name', 'twitter:title', page.title],
    ['name', 'twitter:description', page.description], ['name', 'twitter:image', page.image],
    ['name', 'twitter:image:alt', page.imageAlt]
  ];
}
