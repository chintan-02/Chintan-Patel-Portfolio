import { checker, holdout, staging, walkthrough } from './projectEvidence.js';
import { projects } from './projects.js';
import { roleEvidence } from './roleEvidence.js';
import { writingItems } from './writing.js';

// Group by engineering question. Only the steps inside an implemented project form a workflow.
export const areas = [
  {
    icon: 'ShieldCheck',
    name: 'Governed AI systems',
    question: 'How can consequential recommendations remain traceable, reviewable and controlled?',
    entries: ['regimpact-ai', 'regimpact-model-engine'],
  },
  {
    icon: 'HeartPulse',
    name: 'Machine learning & safe decisions',
    question: 'How can predictions support people without replacing their judgment?',
    entries: ['triageai'],
  },
  {
    icon: 'BookOpenCheck',
    name: 'Grounded intelligence',
    question: 'How can AI-generated recommendations remain connected to evidence?',
    entries: ['policygpt', 'resumeiq'],
  },
  {
    icon: 'Workflow',
    name: 'Agentic workflows',
    question: 'How can intelligent agents use tools within explicit boundaries?',
    entries: ['product-finder-ai-agent', 'regimpact-companion'],
  },
  {
    icon: 'ChartNoAxesCombined',
    name: 'Data, prediction & experimentation',
    question: 'How can data support better operational decisions?',
    entries: ['assetpulse-ai', 'finpulse-ai'],
  },
];

const article = (slug) => writingItems.find((item) => item.slug === slug).route;
const source = (record) => [record.evidenceLabel, record.evidenceUrl];
export const details = {
  'assetpulse-ai': {
    problem: 'Could equipment readings help a maintenance team decide when to inspect an asset?',
    decision:
      'The proposed time-series features would use only readings available at prediction time. Later observations could otherwise make a maintenance forecast look more accurate than it is.',
    limit: 'The historical CI run verifies Python checks only.',
    links: [['Historical CI check', 'https://github.com/chintan-02/assetpulse-ai/actions/runs/47698216909']],
  },
  'finpulse-ai': {
    problem: 'Would a cashback offer change customer behavior, or would the same change happen without it?',
    decision:
      'A risk model could predict unusual transactions. To estimate the effect of cashback, I would randomly assign an offer and compare outcomes against a control group.',
    limit: 'No implemented experiment, published result or real financial impact is claimed.',
  },
  triageai: {
    problem: projects.find((item) => item.slug === 'triageai').homepage.description,
    steps: [
      'Intake & feature confirmation',
      'LightGBM classification · ESI 3–5',
      'Safety rules · may escalate to ESI 2',
      'Recommend routing',
      'Clinician review · accept or override',
    ],
    safetyStep: 2,
    decision:
      'After classification, separate rules can escalate a high-acuity case to ESI 2. Routing uses the resulting level. A clinician can override the suggestion with a reason.',
    limit:
      'The educational demo supports clinician sign-off on synthetic inputs. Offline testing showed weaker ESI 5 performance. Scores differ from the earlier model-card run. No clinical validation.',
    links: [
      ['Registry evidence', '/engineering#registry-results'],
      ['Model comparison', article('lightgbm-vs-xgboost')],
    ],
  },
  policygpt: {
    problem: 'Can a reader check an answer against the exact page of a policy document?',
    steps: [
      'Indexed policy PDF + user question',
      'Retrieve passages',
      'Check answerability',
      'Generate a cited answer or decline',
    ],
    decision:
      'Check source support before generation. Decline unsupported questions. If the provider fails, keep the available citations so readers can still inspect the evidence.',
    limit:
      `PolicyGPT passed ${holdout.passed} local holdout cases on a fictional HR handbook. It correctly declined ${holdout.declined} unsupported questions. An exact keyword check counted “lock” instead of “locked” as a miss.`,
    links: [source(roleEvidence.retrieval)],
  },
  resumeiq: {
    problem:
      'A polished rewrite can introduce a skill or level of responsibility the candidate never claimed.',
    steps: [
      'Job requirements + source Resume',
      'Match evidence',
      'Draft a bullet',
      'Check claims',
      'Human review',
    ],
    decision:
      'Deterministic checks flag unsupported skills, stronger ownership claims, invented numbers and scope changes. Editing a draft requires another check before approval.',
    limit:
      `Checker v3 blocked ${checker.blocked} overstated drafts and wrongly blocked ${checker.falsePositives} honest drafts. The same AI assistant wrote the checker and drafted the synthetic holdout and labels. Independent human validation is pending.`,
    links: [source(roleEvidence.claimChecking)],
  },
  'product-finder-ai-agent': {
    problem: 'A shopper changes one preference. How can search preserve the other constraints?',
    steps: ['Shopper request', 'Google ADK · structured filter change', 'Python validation & catalog search'],
    outcomes: [
      ['Matches found', 'Return products that satisfy the filters.'],
      ['No matches', 'Keep the filters. If a higher budget would help, ask before raising it.'],
    ],
    decision:
      'React carries the active filters between turns. Gemini proposes changes through one Google ADK agent. Python validates the changes and searches the catalog.',
    limit:
      `A paced, hosted walkthrough passed ${walkthrough.conversations} scripted conversations (${walkthrough.turns} turns) on a fixed sample catalog. Earlier runs hit provider rate limits.`,
    links: [source(roleEvidence.tools)],
  },
  'regimpact-companion': {
    problem:
      'How could an investigator examine permitted sources without gaining the ability to change a review?',
    decision:
      'The proposed tools would be read-only. Token validation authenticates the user. RegImpact AI would still control access to each record and all review decisions.',
    limit: 'The article explains the proposed security boundary.',
    links: [['Companion design note', article('regimpact-secure-ai-companion')]],
  },
  'regimpact-ai': {
    problem: 'Can an analyst trace a proposed control back to the clause that changed?',
    steps: [
      'Source documents',
      'Regulatory changes',
      'Hybrid retrieval & mapping',
      'Authorized review',
      'Audit records',
    ],
    decision:
      'Hybrid search finds sections. Token overlap ranks controls. FastAPI checks reviewer permissions before saving a decision and reason.',
    limit:
      'A local test denied a Viewer write on synthetic data (HTTP 403). Blinded evaluation used one human reference. Independent second review and adjudication remain pending. The v0.5.0 run verifies Azure staging on 2 September 2026 only.',
    links: [
      [
        'Permission test',
        'https://github.com/chintan-02/regimpact-ai/blob/89cea6bedce85935c546d592d2e92d7d53e615fc/apps/api/tests/test_reviewer_walkthrough.py',
      ],
      ['Staging run', staging.url],
    ],
  },
  'regimpact-model-engine': {
    problem:
      'How could a reviewer assess a model suggestion without giving the model authority over the record?',
    decision:
      'Compare each candidate against a baseline before offering it for inference. RegImpact AI would retain authorization and review decisions.',
    limit:
      'No implemented provider, benchmark or integrated deployment is claimed. The linked study covers the existing review application only.',
    links: [['RegImpact AI case study', projects.find((p) => p.slug === 'regimpact-ai').caseStudyUrl]],
  },
};

export const labels = { study: 'Published case study', foundation: 'Development foundation', planned: 'Planned' };

export const roadmap = [
  {
    slug: 'regimpact-companion',
    title: 'RegImpact Companion',
    maturity: 'foundation',
    summary: 'Local token checks are implemented. Read-only investigations of permitted sources are planned. No connected demo is available.'
  },
  {
    slug: 'regimpact-model-engine',
    title: 'RegImpact Model Engine',
    maturity: 'planned',
    summary: 'An optional provider for model adaptation, evaluation and inference. It would have no authority to write review decisions.'
  },
  {
    slug: 'assetpulse-ai',
    title: 'AssetPulse AI',
    maturity: 'foundation',
    summary: 'Project setup and quality checks are in place. Predictive maintenance evaluation is still ahead.'
  },
  {
    slug: 'finpulse-ai',
    title: 'FinPulse AI',
    maturity: 'planned',
    summary: 'A proposed SQL and experimentation project using synthetic data.'
  },
];

export const portfolio = new Map([...projects, ...roadmap].map(project => [project.slug, project]));
