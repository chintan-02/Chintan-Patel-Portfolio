import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  ChartNoAxesCombined,
  HeartPulse,
  Layers,
  Plus,
  ShieldCheck,
  Workflow,
  X,
} from 'lucide-react';
import { projects } from '../../data/projects.js';
import { roleEvidence } from '../../data/roleEvidence.js';
import { writingItems } from '../../data/writing.js';
import '../../styles/portfolio-map.css';

// Group by engineering question. Only the steps inside an implemented project form a workflow.
const areas = [
  {
    icon: ShieldCheck,
    name: 'Governed AI systems',
    question: 'How can consequential recommendations remain traceable, reviewable and controlled?',
    entries: ['regimpact-ai', 'RegImpact Model Engine'],
  },
  {
    icon: HeartPulse,
    name: 'Machine learning & safe decisions',
    question: 'How can predictions support people without replacing their judgment?',
    entries: ['triageai'],
  },
  {
    icon: BookOpenCheck,
    name: 'Grounded intelligence',
    question: 'How can AI-generated recommendations remain connected to evidence?',
    entries: ['policygpt', 'resumeiq'],
  },
  {
    icon: Workflow,
    name: 'Agentic workflows',
    question: 'How can intelligent agents use tools within explicit boundaries?',
    entries: ['product-finder-ai-agent', 'RegImpact Companion'],
  },
  {
    icon: ChartNoAxesCombined,
    name: 'Data, prediction & experimentation',
    question: 'How can data support better operational decisions?',
    entries: ['AssetPulse AI', 'FinPulse AI'],
  },
];

const article = (slug) => writingItems.find((item) => item.slug === slug).route;
const source = (record) => [record.evidenceLabel, record.evidenceUrl];
const details = {
  'AssetPulse AI': {
    problem: 'Could equipment readings help a maintenance team decide when to inspect an asset?',
    decision:
      'The proposed time-series features would use only readings available at prediction time. Later observations could otherwise make a maintenance forecast look more accurate than it is.',
    limit: 'The historical CI run verifies Python checks only.',
    links: [['Historical CI check', 'https://github.com/chintan-02/assetpulse-ai/actions/runs/47698216909']],
  },
  'FinPulse AI': {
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
      'The educational demo supports clinician sign-off on synthetic inputs. Offline testing showed weaker ESI 5 performance. Registry and model-card scores differ. No clinical validation.',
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
      'PolicyGPT passed 23/24 local holdout cases on a fictional HR handbook. It correctly declined 4/4 unsupported questions. An exact keyword check counted “lock” instead of “locked” as a miss.',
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
      'Checker v3 blocked 20/20 overstated drafts and wrongly blocked 3/20 honest drafts. The same AI assistant wrote the checker and drafted the synthetic holdout and labels. Independent human validation is pending.',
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
      'A paced, hosted walkthrough passed 5/5 scripted conversations (25/25 turns) on a fixed sample catalog. Earlier runs hit provider rate limits.',
    links: [source(roleEvidence.tools)],
  },
  'RegImpact Companion': {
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
      'Hybrid search proposes controls. FastAPI checks permissions. An authorized reviewer makes the decision and records a reason.',
    limit:
      'A local test denied a Viewer write on synthetic data (HTTP 403). Blinded evaluation used one human reference. Independent second review and adjudication remain pending. The v0.5.0 run verifies Azure staging on 2 September 2026 only.',
    links: [
      [
        'Permission test',
        'https://github.com/chintan-02/regimpact-ai/blob/89cea6bedce85935c546d592d2e92d7d53e615fc/apps/api/tests/test_reviewer_walkthrough.py',
      ],
      ['Staging run', 'https://github.com/chintan-02/regimpact-ai/actions/runs/33695340705'],
    ],
  },
  'RegImpact Model Engine': {
    problem:
      'How could a reviewer assess a model suggestion without giving the model authority over the record?',
    decision:
      'Compare each candidate against a baseline before offering it for inference. RegImpact AI would retain authorization and review decisions.',
    limit:
      'No implemented provider, benchmark or integrated deployment is claimed. The linked study covers the existing review application only.',
    links: [['RegImpact AI case study', projects.find((p) => p.slug === 'regimpact-ai').caseStudyUrl]],
  },
};

const labels = { study: 'Published case study', foundation: 'Development foundation', planned: 'Planned' };
const practices = [
  ['Interfaces & APIs', 'TriageAI pairs a React intake screen with Python and FastAPI.'],
  [
    'Data & retrieval',
    'RegImpact AI combines PostgreSQL and pgvector. PolicyGPT retrieves passages with ChromaDB.',
  ],
  [
    'Models & evaluation',
    'TriageAI checks errors by class. ResumeIQ checks draft claims against source text.',
  ],
  [
    'Delivery',
    'PolicyGPT runs locally with Docker Compose. GitHub Actions deployed RegImpact AI to Azure staging in September 2026.',
  ],
];

function entryFor(key, roadmap) {
  const project = projects.find((p) => p.slug === key);
  if (project) return { key, title: project.title, status: 'study', href: project.caseStudyUrl };
  const [title, state, summary] = roadmap.find(([name]) => name === key);
  return { key, title, status: state === 'Planned' ? 'planned' : 'foundation', summary };
}

function Marker({ status }) {
  return <span aria-hidden="true" className={'epm-marker epm-' + status} />;
}

// Keep Tab inside the top layer even at the browser chrome boundary.
function cycleFocus(event) {
  if (event.key !== 'Tab') return;
  const controls = event.currentTarget.querySelectorAll('button, a[href]');
  const first = controls[0],
    last = controls[controls.length - 1];
  if (event.target !== (event.shiftKey ? first : last)) return;
  event.preventDefault();
  const next = event.shiftKey ? last : first;
  next.focus();
}

function ProjectDetail({ entry, onClose }) {
  const ref = useRef(null);
  const { problem, steps, safetyStep, outcomes, decision, limit, links = [] } = details[entry.key];
  useLayoutEffect(() => {
    const dialog = ref.current;
    const previous = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="epm-dialog"
      aria-labelledby="map-project-title"
      aria-describedby="map-project-status"
      onKeyDown={cycleFocus}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div>
        <div className="epm-top">
          <span id="map-project-status">
            <Marker status={entry.status} />
            {labels[entry.status]}
          </span>
          <button type="button" aria-label="Close project details" onClick={onClose}>
            <X size={19} />
          </button>
        </div>
        <div className="epm-body">
          <h3 id="map-project-title">{entry.title}</h3>
          <p>{problem}</p>
          {steps && (
            <ol aria-label="Project workflow">
              {steps.map((step, i) => (
                <li key={step} className={i === safetyStep ? 'epm-safety' : undefined}>
                  {step}
                </li>
              ))}
            </ol>
          )}
          {outcomes && (
            <dl className="epm-outcomes" aria-label="Search outcomes">
              {outcomes.map(([label, text]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          )}
          <h4>{steps ? 'Engineering decision' : 'Design intent'}</h4>
          <p>{decision}</p>
          <h4>Evidence and scope</h4>
          <p>
            {entry.summary && entry.summary + ' '}
            {limit}
          </p>
          <div className="epm-links">
            {entry.href ? (
              <Link to={entry.href} onClick={onClose}>
                Read case study <ArrowRight size={15} />
              </Link>
            ) : (
              <a href="#roadmap" onClick={onClose}>
                View project status <ArrowRight size={15} />
              </a>
            )}
            {links.map(([label, href]) =>
              href.startsWith('/') ? (
                <Link key={label} to={href} onClick={onClose}>
                  {label} <ArrowRight size={15} />
                </Link>
              ) : (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                  {label} <ArrowUpRight size={15} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}

export function PortfolioMap({ roadmap }) {
  const [entry, setEntry] = useState(null);
  return (
    <section className="epm" id="engineering-portfolio-map" aria-labelledby="epm-heading">
      <div className="epm-eyebrow">
        <span className="folio-kicker">Engineering portfolio map</span>
        <a href="#published-studies">
          Jump to studies <ArrowDown size={14} />
        </a>
      </div>
      <div className="epm-intro">
        <h2 id="epm-heading">
          Different problems.
          <br />
          <em>One engineering direction.</em>
        </h2>
        <p>
          My projects explore different parts of building practical AI systems — from understanding data and
          evaluating models to delivering reliable software, grounded recommendations and human-reviewed
          decisions.
        </p>
      </div>
      <div className="epm-key">
        <span>Choose a project to inspect its scope.</span>
        {Object.entries(labels).map(([state, label]) => (
          <span key={state}>
            <Marker status={state} />
            {label}
          </span>
        ))}
      </div>
      <div className="epm-areas">
        {areas.map(({ icon: Icon, name, question, entries }) => (
          <div key={name} className="epm-area">
            <div className="epm-node">
              <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
            </div>
            <div className="epm-question">
              <h3>{name}</h3>
              <p>{question}</p>
            </div>
            <div className="epm-projects">
              {entries.map((key) => {
                const item = entryFor(key, roadmap);
                return (
                  <button
                    type="button"
                    key={key}
                    data-project={key}
                    aria-haspopup="dialog"
                    onClick={() => setEntry(item)}
                  >
                    <Marker status={item.status} />
                    <span>{item.title}</span>
                    <span className="sr-only"> · {labels[item.status]}</span>
                    <Plus size={15} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="epm-foundation">
        <h3>
          <Layers size={17} aria-hidden="true" />
          Shared engineering practices
        </h3>
        <dl>
          {practices.map(([label, example]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{example}</dd>
            </div>
          ))}
        </dl>
      </div>
      {entry && <ProjectDetail entry={entry} onClose={() => setEntry(null)} />}
    </section>
  );
}
