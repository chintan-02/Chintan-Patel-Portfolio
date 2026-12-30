import { checker, holdout, registry, walkthrough } from './projectEvidence.js';
export const projects = [
  {
    slug: 'regimpact-ai',
    study: 'regimpact',
    maturity: 'study',
    writingUrl: '/writing/regimpact-azure-deployment',
    category: 'Regulatory AI · AI Systems Engineering',
    title: 'RegImpact AI',
    subtitle: 'Regulatory Change Impact & Controls Assurance Platform',
    status: 'Locally verified reviewer workflow · v0.5.0 Azure staging',
    featured: true,
    featuredOrder: 1,
    proofHighlight: {
      value: 'Ephemeral',
      label: 'Azure staging lifecycle',
      detail: 'Provision → validate → preserve evidence → teardown'
    },
    homepage: {
      order: 1,
      capture: 'Local walkthrough',
      captureScope: 'Synthetic data',
      category: 'Regulatory intelligence',
      subtitle: 'Which controls need a second look when a rule changes?',
      description: 'I built the FastAPI services and Next.js review interface that connect a changed clause to its source, a proposed control and an analyst’s decision.',
      status: 'Azure staging · 2 Sep 2026',
      scope: 'The screenshot shows a later local walkthrough with synthetic data. The September release documents staging only.',
      metrics: [
        {
          value: '72 → 24 hours',
          label: 'Reporting window in the sample clause'
        },
        {
          value: 'Deferred',
          label: 'Analyst decision on control REG-IR-01'
        }
      ],
      stack: [
        'FastAPI',
        'Next.js',
        'PostgreSQL + pgvector',
        'Redis',
        'Azure Container Apps'
      ]
    },
    homepageVisual: {
      type: 'image',
      src: '/images/regimpact-walkthrough/clause-comparison.png',
      alt: 'Two synthetic reporting windows compared in RegImpact AI'
    },
    description:
      'Helps analysts see what changed in a regulation, identify affected obligations, and review the controls that may need updating.',
    problem:
      'Regulatory change is not just a search problem. Teams need to prove what changed, which obligations were inferred, which controls may be affected, who reviewed the proposal, and why a decision was accepted or rejected.',
    contribution:
      'Engineered the FastAPI and Next.js platform, PostgreSQL and pgvector retrieval layer, asynchronous Redis/Dramatiq workloads, human-review workflow, observability, infrastructure as code, verified Azure staging delivery, and the later cost-aware staging redesign.',
    outcome:
      'Released v0.5.0 to protected Azure staging with OIDC-based CI/CD and immutable evidence, then redesigned staging around bounded background jobs, reduced log ingestion, and automatic teardown after validation to eliminate unnecessary idle infrastructure.',
    stack: [
      'Python',
      'FastAPI',
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'pgvector',
      'Redis',
      'Dramatiq',
      'Azure Container Apps',
      'Bicep',
      'GitHub Actions',
      'Docker'
    ],
    features: [
      'Versioned Regulatory Ingestion',
      'Section-Level Change Detection',
      'Evidence-Linked Obligation Analysis',
      'Hybrid Full-Text + Vector Retrieval',
      'Control Mapping',
      'Policy-Gated Human Review',
      'Tenant-Aware RBAC',
      'Structured Logs, Metrics & Tracing'
    ],
    metrics: [
      { value: 'v0.5.0', label: 'Verified staging release' },
      { value: '3 + 3', label: 'Apps + scheduled jobs in current staging topology' },
      { value: 'OIDC', label: 'GitHub-to-Azure delivery' },
      { value: 'Ephemeral', label: 'Default staging lifecycle' }
    ],
    proofStrip: [
      'Azure staging verified',
      'Ephemeral staging lifecycle',
      'OIDC + Bicep',
      'Human approval gates'
    ],
    pipeline: [
      'Regulatory Sources',
      'Scheduled Ingestion',
      'Immutable Versions',
      'Section Change Detection',
      'Obligation Analysis',
      'Hybrid Retrieval',
      'Control Mapping',
      'Policy Gates',
      'Authorized Review',
      'Audit Trail'
    ],
    githubUrl: 'https://github.com/chintan-02/regimpact-ai',
    releaseUrl: 'https://github.com/chintan-02/regimpact-ai/releases/tag/v0.5.0',
    seo: {
      title: 'RegImpact AI | Regulatory Change & Controls Assurance Case Study',
      description: 'Trace regulatory changes through hybrid section retrieval, deterministic control mapping and human review in RegImpact AI. Includes a September 2026 Azure staging run.'
    },
    caseStudyUrl: '/case-studies/regimpact-ai',
    walkthroughId: 'verified-local-walkthrough',
    accent: 'from-amber-400 to-cyan-400'
  },
  {
    slug: 'triageai',
    study: 'triageai',
    maturity: 'study',
    writingUrl: '/writing/lightgbm-vs-xgboost',
    category: 'Healthcare AI',
    title: 'TriageAI',
    subtitle: 'Clinical Intake & ESI Care Routing Assistant',
    status: 'Educational demo · Cloud Run + PostgreSQL',
    featured: true,
    featuredOrder: 2,
    proofHighlight: {
      value: registry.downgrade,
      label: 'ESI 3 → 5 under-triage · lower is better',
      detail: 'Share of true ESI 3 test cases predicted as ESI 5'
    },
    homepage: {
      order: 2,
      category: 'Clinical decision support',
      subtitle: 'Clinical intake, with a human in control.',
      description: 'I integrated the LightGBM model into our SAIT team’s review workflow. Clinicians can correct the intake and override a suggestion.',
      status: 'Educational team demo',
      scope: 'Offline registry test. The model card reports different values. This educational project has no clinical validation.',
      metrics: [
        {
          value: registry.macroF1,
          label: 'Macro F1 · ESI 3/4/5'
        },
        {
          value: registry.esi5F1,
          label: 'ESI 5 F1 · weakest class'
        }
      ],
      stack: [
        'React',
        'FastAPI',
        'LightGBM',
        'PostgreSQL',
        'Cloud Run'
      ]
    },
    homepageVisual: {
      type: 'image',
      src: '/images/case-studies/triageai/05-prediction-result.png',
      alt: 'TriageAI prediction and clinician sign-off'
    },
    description:
      'An educational intake assistant that turns clinical notes into reviewable fields and care-routing suggestions, with clinicians responsible for the final decision.',
    problem:
      'Emergency intake requires more than a model label. Clinical notes and structured data must be reviewable, higher-risk signals need transparent escalation, clinicians must remain the final authority, and every meaningful action should be traceable.',
    contribution:
      'I integrated LightGBM into our SAIT team’s React and FastAPI review workflow. Clinicians can confirm intake fields and override a routing suggestion.',
    outcome:
      `The offline LightGBM V2 registry reports ${registry.accuracy} accuracy, ${registry.macroF1} macro F1 and ${registry.esi5F1} ESI 5 F1. It classified ${registry.downgrade} of true ESI 3 test cases as ESI 5.`,
    stack: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'LightGBM',
      'Scikit-learn',
      'SQLAlchemy',
      'PostgreSQL',
      'Alembic',
      'Google Cloud Run',
      'Google Cloud Storage',
      'Secret Manager',
      'Cloud Monitoring',
      'Docker',
      'ReportLab',
      'pytest'
    ],
    features: [
      'Clinical Intake NLP',
      'Evidence-Linked Extraction',
      'ESI 3/4/5 Prediction',
      'Safety-Rule Escalation',
      'Clinician Review & Override',
      'Reviewed NLP Audit Evidence',
      'Dashboard & Assessment Detail',
      'Fresh PDF Snapshots',
      'Owner-Scoped Authentication',
      'Managed PostgreSQL + Migrations',
      'Private GCS Reports',
      'Scheduled Demo Cleanup',
      'Uptime + Failure Alerts'
    ],
    metrics: [
      { value: registry.accuracy, label: 'Offline accuracy' },
      { value: registry.macroF1, label: 'Macro F1 · ESI 3/4/5 test set' },
      { value: registry.esi5F1, label: 'ESI 5 F1' },
      { value: registry.downgrade, label: 'ESI 3 → 5 under-triage · lower is better' }
    ],
    screenshots: [
      {
        label: 'Clinical note extraction',
        detail: 'Free-text note converted into reviewable fields, evidence, safety cues, and missing information.'
      },
      {
        label: 'Clinician review before prediction',
        detail: 'Extracted values remain editable and require explicit review confirmation before decision support runs.'
      },
      {
        label: 'Prediction and safety escalation',
        detail: 'LightGBM probabilities, confidence, configured safety rules, and final routing recommendation.'
      },
      {
        label: 'Assessment detail and audit evidence',
        detail: 'Reviewed NLP metadata, clinician actions, and traceability preserved server-side.'
      },
      {
        label: 'PDF decision-support summary',
        detail: 'Backend-generated report with reviewed extraction evidence and safe clinical wording.'
      }
    ],
    pipeline: [
      'Clinical Note or Structured Intake',
      'Evidence-Linked NLP Extraction',
      'Clinician Review & Correction',
      'Feature Builder',
      'LightGBM V2',
      'Safety Rules',
      'Clinician Decision',
      'Audit + PDF'
    ],
    previewUrl: 'https://triageai-chintan-staging.netlify.app/',
    githubUrl: 'https://github.com/chintan-02/triageai-esi-care-routing',
    seo: {
      title: 'TriageAI — Clinical Intake & ESI Care Routing | Chintan Patel',
      description: 'Explore LightGBM inference, offline evaluation, safety rules and clinician override in a SAIT team capstone. Educational demo without clinical validation.',
      imageAlt: 'TriageAI clinical intake command center and review-first ESI care-routing workflow',
      image: '/images/case-studies/triageai/01-command-center.png',
      width: 2944,
      height: 1428,
      type: 'image/png'
    },
    caseStudyUrl: '/case-studies/triageai',
    walkthroughId: 'try-the-workflow',
    accent: 'from-amber-400 to-orange-500'
  },
  {
    slug: 'policygpt',
    study: 'policygpt',
    maturity: 'study',
    writingUrl: '/writing/rag-evaluation-beyond-demo',
    category: 'GenAI · RAG · AI Systems Engineering',
    title: 'PolicyGPT Enterprise',
    subtitle: 'Policy Answers with Source Citations',
    status: 'Local Docker release · citation-backed policy search',
    featured: true,
    featuredOrder: 3,
    proofHighlight: {
      value: '358',
      label: 'PolicyGPT tests · release snapshot',
      detail: '230 backend + 128 frontend'
    },
    homepage: {
      order: 3,
      category: 'Retrieval-augmented generation',
      subtitle: 'A useful answer shows its sources.',
      description: 'I built a policy search workflow that cites the page behind an answer and declines questions when the retrieved passages lack support.',
      status: 'Local Docker release',
      scope: 'The holdout uses a fictional handbook. The test count describes software coverage, separate from answer quality.',
      metrics: [
        {
          value: holdout.passed,
          label: 'Local holdout cases passed'
        },
        {
          value: '358 tests',
          label: 'Release software suite'
        }
      ],
      stack: [
        'Next.js',
        'FastAPI',
        'PostgreSQL',
        'ChromaDB',
        'Docker Compose'
      ]
    },
    homepageVisual: {
      type: 'image',
      src: '/images/case-studies/policygpt/01-policygpt-citation-backed-answer.png',
      alt: 'PolicyGPT answer with supporting page citations'
    },
    description:
      'Answers questions about uploaded policy PDFs with page-level sources, and falls back safely when the documents do not support an answer.',
    problem:
      'Policy answers are consequential. A fluent response without provenance is difficult to review, and raw vector similarity does not prove that retrieved text directly supports a question. PolicyGPT makes identity, evidence, answerability, failure states, and readiness part of the product contract.',
    contribution:
      'Built the ingestion architecture, evidence API, retrieval and evidence-gating logic, answerability diagnostics, Next.js console, PostgreSQL document lifecycle, controlled evaluation workflow, and release-like Docker Compose environment.',
    outcome:
      `Passed ${holdout.passed.replace('/', ' of ')} local holdout cases, with ${holdout.declined.replace('/', ' of ')} correct refusals and zero request errors.`,
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'ChromaDB',
      'SentenceTransformers',
      'Docker Compose'
    ],
    features: [
      'SHA-256 Duplicate Prevention',
      'Document Lifecycle Metadata',
      'Evidence Gate',
      'Calibrated Answerability',
      'Page-Level Citations',
      'Provider-Resilient Fallback',
      '24-Case Holdout Evaluation',
      'Request IDs & Structured Logs'
    ],
    metrics: [
      { value: 'Docker Compose', label: 'Verified local release' },
      { value: holdout.passed, label: 'Final holdout cases passed' },
      { value: '230', label: 'Backend tests' },
      { value: '128', label: 'Frontend tests' }
    ],
    proofStrip: [
      'Docker Compose',
      `${holdout.passed} holdout cases passed`,
      '230 backend tests',
      '128 frontend tests'
    ],
    evaluationMetrics: [
      { value: '100%', label: 'Answer-readiness accuracy' },
      { value: '100%', label: 'Unsupported / fallback accuracy' },
      { value: '100%', label: 'Expected-page retrieval hit rate' },
      { value: '0', label: 'Request errors' }
    ],
    screenshots: [
      {
        label: 'Documents workspace',
        detail: 'PDF upload, registry search, lifecycle state, duplicate handling, and document details.'
      },
      {
        label: 'Evidence-backed Ask',
        detail: 'Supported answer or citation-only fallback with confidence diagnostics and page citations.'
      },
      {
        label: 'Unsupported-question state',
        detail: 'Generation is blocked when indexed documents do not directly support the request.'
      },
      {
        label: 'Evaluation workspace',
        detail: 'Latest validated benchmark artifact, case diagnostics, confidence, and provider reliability.'
      },
      {
        label: 'System readiness',
        detail: 'Separate liveness, dependency readiness, PostgreSQL, Chroma, and provider state.'
      }
    ],
    pipeline: [
      'PDF Validation & Identity',
      'PostgreSQL Lifecycle',
      'Page Extraction & Chunking',
      'SentenceTransformer Embeddings',
      'ChromaDB Retrieval',
      'Evidence Diagnostics',
      'Generation or Safe Fallback',
      'Evaluation & Operations'
    ],
    githubUrl: 'https://github.com/chintan-02/policygpt-enterprise',
    releaseUrl: 'https://github.com/chintan-02/policygpt-enterprise/releases/tag/v0.3.0',
    seo: {
      title: 'PolicyGPT Enterprise | Evidence-Gated Policy RAG Case Study',
      description: 'See how PolicyGPT uses FastAPI and ChromaDB for policy retrieval, page citations and refusals. Review local RAG evaluation on one fictional handbook.',
      imageAlt: 'PolicyGPT Enterprise evidence-backed policy answer with confidence diagnostics and page-level citations',
      image: '/images/case-studies/policygpt/01-policygpt-citation-backed-answer.png',
      width: 1600,
      height: 815,
      type: 'image/png'
    },
    caseStudyUrl: '/case-studies/policygpt-enterprise',
    walkthroughId: 'unsupported-answer-safety',
    accent: 'from-amber-400 to-violet-400'
  },
  {
    slug: 'product-finder-ai-agent',
    study: 'product-finder',
    maturity: 'study',
    category: 'AI Agents',
    title: 'Product Finder AI Agent',
    subtitle: 'Grounded Product Search with Deterministic Tools',
    status: 'Historical deployment · sample catalog',
    featured: true,
    featuredOrder: 4,
    proofHighlight: {
      value: 'Cloud Run',
      label: 'Historical backend deployment',
      detail: 'Netlify frontend + Secret Manager'
    },
    homepage: {
      metrics: [
        { value: 'Cloud Run', label: 'Backend deployment' },
        { value: 'Netlify', label: 'Frontend deployment' }
      ],
      stack: ['Google ADK', 'Gemini', 'FastAPI', 'React', 'Cloud Run'],
      scope: 'Sample catalogue · Python validates filters and selects matches'
    },
    description:
      'Carries shopping constraints across turns and checks matches against a fixed catalogue.',
    problem:
      'Natural-language product search is useful only when the model cannot invent catalogue facts or perform unreliable numeric filtering.',
    contribution:
      'Built a single Google ADK agent for intent interpretation while keeping authoritative category and price filtering in deterministic Python services exposed through FastAPI.',
    outcome:
      `Deployed the containerized backend to Google Cloud Run and the React frontend to Netlify, with the Gemini key stored in Google Secret Manager and a hosted evaluation that passed ${walkthrough.conversations.replace('/', ' of ')} scripted conversations with ${walkthrough.turns} turns.`,
    stack: [
      'Google ADK',
      'Gemini',
      'Python',
      'FastAPI',
      'React',
      'Docker',
      'Google Cloud Run',
      'Google Secret Manager'
    ],
    features: [
      'Single-Agent Tool Orchestration',
      'Deterministic Product Filtering',
      'Structured Tool Results',
      'FastAPI Validation',
      'Non-Root Docker Container',
      'Secret Manager Integration'
    ],
    metrics: [
      { value: 'Cloud Run', label: 'Backend deployment' },
      { value: 'Netlify', label: 'Frontend deployment' }
    ],
    githubUrl: 'https://github.com/chintan-02/product-finder-adk-agent',
    previewUrl: 'https://product-finder-adk-chintan.netlify.app/',
    seo: {
      title: 'Product Finder AI Agent | Chintan Patel',
      description: 'Follow a Google ADK agent through Gemini tool calls, conversation state and Python filter checks. Review scripted searches on a fixed catalogue.',
      imageAlt: 'Product Finder search interface and example queries',
      image: '/images/case-studies/product-finder/search-home.webp',
      width: 1280,
      height: 710,
      type: 'image/webp'
    },
    caseStudyUrl: '/case-studies/product-finder-ai-agent',
    walkthroughId: 'walkthrough-and-verification',
    accent: 'from-amber-400 to-orange-400'
  },
  {
    slug: 'resumeiq',
    study: 'resumeiq',
    maturity: 'study',
    category: 'NLP / Resume Intelligence',
    title: 'ResumeIQ',
    subtitle: 'Evidence-Grounded Resume Tailoring',
    status: 'Educational demo · synthetic evaluation',
    featured: true,
    featuredOrder: 3.5,
    homepage: {
      metrics: [
        { value: '0.77', label: 'Matcher macro-F1 · synthetic holdout' },
        { value: checker.blocked, label: 'Overstated drafts blocked · synthetic holdout' }
      ],
      stack: ['Next.js', 'FastAPI', 'Python', 'Cloud Run', 'Vercel'],
      scope: 'Candidate decision support evaluated on synthetic data.'
    },
    homepageVisual: {
      type: 'image',
      src: '/images/case-studies/resumeiq/demo-v2.webp',
      alt: 'ResumeIQ fit map with highlighted resume evidence',
      caption: 'ResumeIQ explains how strongly the cited resume passage supports each requirement.'
    },
    description: 'Maps job requirements to exact resume passages, grades evidence strength, and checks drafted bullets for unsupported claims.',
    cardScope: `Checker v3 wrongly blocked ${checker.falsePositives} honest drafts. The synthetic test cases were AI-drafted and may share the same assistant’s biases.`,
    problem: 'Keyword overlap obscures weak evidence, and generated rewrites can exaggerate what a candidate did.',
    contribution: 'Built evidence matching, document parsing, optional Claude drafting, deterministic claim checks, and a Next.js workflow backed by FastAPI.',
    outcome: `Matcher v3 scored 0.77 macro-F1 on 34 synthetic held-out cases. Checker v3 blocked ${checker.blocked} overstated drafts and wrongly blocked ${checker.falsePositives} honest drafts on its holdout. In a live model run, an AI audit found no clearly overstated final bullet, while new synonyms still caused false alarms.`,
    stack: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'Claude API', 'Cloud Run', 'Vercel', 'GitHub Actions'],
    features: ['PDF, DOCX & TXT parsing', 'Exact source citations', 'Evidence strength', 'Tailor plan', 'Edited-draft rechecks', 'Report export'],
    metrics: [
      { value: '0.77', label: 'Synthetic holdout macro-F1' },
      { value: checker.blocked, label: 'Overstated drafts blocked on checker holdout' },
      { value: '148 + 20', label: 'API and web tests passed' }
    ],
    previewUrl: 'https://resumeiq-chintan.vercel.app/demo',
    githubUrl: 'https://github.com/chintan-02/resumeiq',
    seo: {
      title: 'ResumeIQ — Evidence-Grounded Resume Tailoring | Chintan Patel',
      description: 'Explore ResumeIQ’s NLP requirement matching, evidence links and claim checks for proposed edits, including false blocks on synthetic examples.',
      imageAlt: 'ResumeIQ fit map and highlighted resume evidence',
      image: '/images/case-studies/resumeiq/og-resumeiq.png',
      width: 1200,
      height: 630,
      type: 'image/png'
    },
    caseStudyUrl: '/case-studies/resumeiq',
    walkthroughId: 'try-the-workflow',
    accent: 'from-amber-400 to-rose-400'
  }
];

export function walkthroughUrl(project) {
  return project.caseStudyUrl + '#' + project.walkthroughId;
}

export function selectedProjects(records) {
  return records.filter(p => p.homepage?.order).sort((a, b) => a.homepage.order - b.homepage.order);
}

export function catalogProjects(records) {
  return records.filter(p => p.featured).sort((a, b) => a.featuredOrder - b.featuredOrder);
}

export const projectFilters = [
  'All',
  'Regulatory AI · AI Systems Engineering',
  'Healthcare AI',
  'GenAI · RAG · AI Systems Engineering',
  'AI Agents',
  'NLP / Resume Intelligence'
];
