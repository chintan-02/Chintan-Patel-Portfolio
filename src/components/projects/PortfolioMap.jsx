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
import { areas, details, labels, portfolio } from '../../data/portfolioMap.js';
import '../../styles/portfolio-map.css';

const icons = { ShieldCheck, HeartPulse, BookOpenCheck, Workflow, ChartNoAxesCombined };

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
  const { problem, steps, safetyStep, outcomes, decision, limit, links = [] } = details[entry.slug];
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
            <Marker status={entry.maturity} />
            {labels[entry.maturity]}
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
            {entry.caseStudyUrl ? (
              <Link to={entry.caseStudyUrl} onClick={onClose}>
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

export function PortfolioMap() {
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
        {areas.map(({ icon, name, question, entries }) => {
          const Icon = icons[icon];
          return (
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
                  const item = portfolio.get(key);
                  return (
                    <button
                      type="button"
                      key={key}
                      data-project={key}
                      aria-haspopup="dialog"
                      onClick={() => setEntry(item)}
                    >
                      <Marker status={item.maturity} />
                      <span>{item.title}</span>
                      <span className="sr-only"> · {labels[item.maturity]}</span>
                      <Plus size={15} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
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
