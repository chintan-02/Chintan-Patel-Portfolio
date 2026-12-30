// The public slug is the stable article ID. Keep partial dates at their recorded precision.
const articles = [
  {
    slug: 'regimpact-ingestion-outbox',
    title: 'What a FastAPI Upload Promises After HTTP 202',
    description: 'RegImpact AI records ingestion work in PostgreSQL before handing it to Redis and Dramatiq. Follow a failed handoff and see where a worker lease helps.',
    projects: ['regimpact-ai'],
    tags: ['Python', 'Backend reliability', 'FastAPI']
  },
  {
    slug: 'product-finder-agent-constraints',
    title: 'Who Can Raise the Budget in an AI Product Search?',
    description: 'One ADK agent interprets a request. Python checks the filters, and the shopper decides whether to accept a higher price in a fixed catalogue.',
    projects: ['product-finder-ai-agent'],
    tags: ['Agent design', 'Tool use', 'Python']
  },
  {
    slug: 'regimpact-secure-ai-companion',
    title: 'Before Building the Agent: Securing Read-Only Access',
    description: 'RegImpact checks client grants and citations. Companion validates tokens locally. Delegated access across services and automated investigations remain proposed.',
    projects: ['regimpact-ai'],
    tags: ['Agentic AI', 'AI Security', 'System Design'],
    datePublished: '2026-11-16',
    dateModified: '2026-12-29'
  },
  {
    slug: 'regimpact-human-ai-evaluation',
    title: 'When AI Labels Aren’t Ground Truth',
    description: 'Two labelers, one blinded human reference and a held-out set of clauses. What the completed RegImpact evaluation measures while independent adjudication is pending.',
    projects: ['regimpact-ai'],
    tags: ['AI Evaluation', 'Human in the Loop', 'Responsible AI'],
    datePublished: '2026-11-15',
    dateModified: '2026-12-29'
  },
  {
    slug: 'regimpact-azure-deployment',
    title: 'Debugging a RegImpact AI Release on Azure',
    description: 'A historical Azure staging release exposed two separate pgvector failures. Follow the fixes from GitHub Actions identity to migration and workload promotion.',
    projects: ['regimpact-ai'],
    tags: ['Azure', 'MLOps', 'CI/CD'],
    publicationMonth: 'September 2026',
    dateModified: '2026-12-29'
  },
  {
    slug: 'policygpt-cost-10000-queries',
    title: 'What Would 10,000 PolicyGPT Questions Cost?',
    description: 'Model the cost of local retrieval, optional generation and retries with explicit assumptions. See which inputs change the estimate most.',
    projects: ['policygpt'],
    tags: ['RAG', 'AI Cost', 'System Design'],
    publicationMonth: 'August 2026',
    dateModified: '2026-12-29'
  },
  {
    slug: 'lightgbm-vs-xgboost',
    title: 'Where TriageAI’s LightGBM Scores Can Mislead',
    description: 'In a SAIT team capstone, the notebook and API can choose different classes from identical scores. See where escalation and clinician review enter the demo.',
    projects: ['triageai'],
    tags: ['Model Selection', 'Healthcare AI', 'ML Engineering'],
    publicationMonth: 'July 2026',
    dateModified: '2026-12-29'
  },
  {
    slug: 'clinical-nlp-safety-layer',
    title: 'From Clinical Text to a Reviewable Intake Form',
    description: 'A synthetic TriageAI example shows how the SAIT team separates editable extraction, missing fields and safety cues from an explicit prediction request.',
    projects: ['triageai'],
    tags: ['Clinical NLP', 'Healthcare AI', 'Human in the Loop'],
    publicationMonth: 'July 2026',
    dateModified: '2026-12-29'
  },
  {
    slug: 'rag-evaluation-beyond-demo',
    title: 'How to Read a RAG Evaluation Failure',
    description: 'PolicyGPT found the expected page and still missed a keyword. Separate page retrieval, refusal and generation in a local fictional-handbook evaluation.',
    projects: ['policygpt'],
    tags: ['RAG Evaluation', 'GenAI', 'System Reliability'],
    publicationMonth: 'July 2026',
    dateModified: '2026-12-29'
  },
  {
    slug: 'model-registry-to-fastapi',
    title: 'What FastAPI Needs Alongside a LightGBM Model',
    description: 'Inside TriageAI’s registry, feature order, thresholds and label mapping determine how a saved model becomes a prediction. Loading the files proves only part of the contract.',
    projects: ['triageai'],
    tags: ['ML Engineering', 'Model Registry', 'FastAPI'],
    publicationMonth: 'July 2026',
    dateModified: '2026-12-29'
  },
  {
    slug: 'resume-intelligence-multi-signal',
    title: 'How ResumeIQ Checks a Rewrite Against the Original',
    description: 'From an archived classifier to a fit map with cited evidence. See how optional drafting and deterministic claim checks can still reject honest wording.',
    projects: ['resumeiq'],
    tags: ['NLP', 'Responsible AI', 'Product Design'],
    publicationMonth: 'July 2026',
    dateModified: '2026-12-29'
  },
  {
    slug: 'evidence-gated-rag',
    title: 'When PolicyGPT Should Refuse an Answer',
    description: 'Trace a handbook question through page retrieval, evidence checks and optional generation. A provider outage and a missing policy need different responses.',
    projects: ['policygpt'],
    tags: ['RAG', 'GenAI', 'System Design'],
    publicationMonth: 'July 2026',
    dateModified: '2026-12-29'
  },
  {
    slug: 'explainable-ai-in-practice',
    title: 'What Can a Reviewer Actually Check?',
    description: 'Compare a source snippet, a model suggestion and a policy citation across TriageAI, ResumeIQ and PolicyGPT. Each supports a different kind of review.',
    projects: ['triageai', 'resumeiq', 'policygpt'],
    tags: ['Explainable AI', 'System Design', 'Synthesis'],
    publicationMonth: 'July 2026',
    dateModified: '2026-12-29'
  },
  {
    slug: 'model-evaluation',
    title: 'Evaluating an ML Model Beyond Accuracy',
    description: 'Use TriageAI’s offline errors to design class-level checks, test calibration and separate model performance from the effect of safety rules.',
    projects: ['triageai'],
    tags: ['ML Evaluation', 'Responsible AI', 'Release Gates'],
    publicationMonth: 'July 2026',
    dateModified: '2026-12-29'
  },
  {
    slug: 'data-drift',
    title: 'What Changed Before the Model Drifted?',
    description: 'A monitoring proposal for extraction, retrieval and ML workflows. Check the input contract and reviewer behaviour before deciding whether to retrain.',
    projects: ['triageai', 'policygpt', 'resumeiq'],
    tags: ['MLOps', 'Monitoring', 'Data Drift'],
    publicationMonth: 'July 2026',
    dateModified: '2026-12-29'
  }
];

export const writingItems = articles.map(item => {
  const published = item.datePublished ?? item.publicationMonth;
  const modified = item.dateModified ? ' · Revised ' + item.dateModified : '';
  return {
    ...item,
    route: '/writing/' + item.slug,
    meta: published ? 'Published ' + published + modified : 'Engineering note'
  };
});

export const fieldNotes = [
  {
    slug: 'evidence-gated-rag',
    summary: 'I separated missing evidence from provider failure so a reader can still inspect the source when generation is unavailable.'
  },
  {
    slug: 'lightgbm-vs-xgboost',
    summary: 'I integrated LightGBM in our SAIT capstone. One example shows why the offline evaluation cannot establish how the API behaves.'
  },
  {
    slug: 'regimpact-azure-deployment',
    summary: 'How I separated a database migration failure from an Azure configuration conflict during the September 2026 staging release.'
  }
];
