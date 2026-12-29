import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { ResponsiveImage } from '../ui/ResponsiveImage.jsx';
import { projects, selectedProjects } from '../../data/projects.js';
import { holdout } from '../../data/projectEvidence.js';
import './selected-work.css';

const entries = selectedProjects(projects);
const copy = {
  'regimpact-ai': {
    question: 'When a regulation changes, which controls need another look?',
    decision: <>AI proposes. <span>Authorized humans decide.</span></>,
    detail: 'I built a workflow that combines text and vector search to find source sections. A separate token-overlap rule ranks controls for an analyst to review.',
    tech: ['FastAPI', 'Next.js', 'PostgreSQL + pgvector'],
    scope: 'The synthetic walkthrough was recorded locally after the Azure staging release.'
  },
  triageai: {
    question: 'How can clinicians check a triage suggestion before acting on it?',
    decision: 'Clinicians can override the model.',
    detail: 'I integrated LightGBM into our SAIT team’s workflow. Separate safety rules can escalate a case to ESI 2 before clinician review.',
    tech: ['React', 'FastAPI', 'LightGBM'],
    scope: 'Educational use only. No clinical validation. Use synthetic data. Backend availability is unverified.',
    caption: 'Clinician review'
  },
  policygpt: {
    question: 'When should a policy assistant decline to answer?',
    decision: 'Answers cite the source page.',
    detail: <>PolicyGPT passed <strong>{holdout.passed}</strong> local holdout cases and correctly declined <strong>{holdout.declined}</strong> unsupported questions.</>,
    tech: ['FastAPI', 'ChromaDB', 'Docker Compose'],
    scope: 'I tested against one fictional handbook. Enterprise performance is unverified.',
    caption: 'Answer with page citations'
  }
};

function Capture({ project: p, lead, caption }) {
  return (
    <Link className="screen-link" to={p.caseStudyUrl} aria-label={`View ${p.title} case study`}>
      <div className="screen-chrome">
        <span className="window-dots" aria-hidden="true">● ● ●</span><span>{caption ?? p.title}</span><ArrowUpRight size={15} />
      </div>
      <div className="combined-screen">
        <ResponsiveImage {...p.homepageVisual} fetchPriority="low" sizes="(min-width:1280px) 526px, (min-width:761px) 43vw, 92vw" />
      </div>
      {lead && <p className="capture-note">{p.homepage.capture}<span>{p.homepage.captureScope}</span></p>}
    </Link>
  );
}

function Actions({ project: p }) {
  return (
    <div className="showcase-links">
      <div className="combined-actions">
        <Link className="folio-primary" to={p.caseStudyUrl}>View case study <ArrowUpRight size={16} /></Link>
        <a className="folio-secondary" href={p.liveUrl || p.githubUrl} target="_blank" rel="noopener noreferrer">
          {p.liveUrl ? 'Try demo' : 'GitHub'} <ArrowUpRight size={16} />
        </a>
        {p.liveUrl && <a className="text-link" href={p.githubUrl} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} /></a>}
      </div>
      {p.slug === 'regimpact-ai' && (
        <Link className="text-link" to="/engineering#staging-lifecycle">Inspect the staging release <ArrowRight size={15} /></Link>
      )}
    </div>
  );
}

function Study({ project: p, lead }) {
  const home = p.homepage;
  const story = copy[p.slug];
  return (
    <article className={lead ? 'showcase-lead' : 'showcase-pair'}>
      <div className="showcase-heading">
        <p className="folio-kicker">{home.category}<span>{home.status}</span></p>
        <h3>{p.title}</h3>
        <p>{story.question}</p>
      </div>
      <Capture project={p} caption={story.caption} lead={lead} />
      <div className="showcase-body">
        <div className="showcase-decision">
          <h4>{story.decision}</h4>
          <p>{story.detail}</p>
          {lead && <p className="showcase-example">Sample regulatory deadline <strong>{home.metrics[0].value}</strong><br />The analyst deferred the control mapping.</p>}
        </div>
        <div className="project-tags">
          {home.stack.filter(t => story.tech.includes(t)).map(t => <span key={t}>{t}</span>)}
        </div>
        <p className="scope-note">{story.scope}</p>
        <Actions project={p} />
      </div>
    </article>
  );
}

export function FeaturedProjects() {
  return (
    <section id="selected-work" className="folio-section combined-work showcase">
      <div className="folio-wrap">
        <div className="folio-section-head">
          <div>
            <p className="folio-kicker">02 / SELECTED WORK</p>
            <h2>From real problems<br />to <em>working systems.</em></h2>
          </div>
          <p>Three practical AI projects where people can review a change, override a prediction or check the source of an answer.</p>
        </div>
        <div className="showcase-grid">
          {entries.map((p,i) => <Study key={p.slug} project={p} lead={i === 0} />)}
        </div>
        <Link to="/projects" className="more-work">
          <span>THE FULL COLLECTION</span><strong>All projects</strong><ArrowUpRight size={20} />
        </Link>
      </div>
    </section>
  );
}
