import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Monitor, Database, Server, Layers, ArrowRight, ArrowDown, ArrowUpRight } from 'lucide-react';
import { ExpandableImage } from '../ui/VisualProof.jsx';
import { EvaluationScorecard } from '../mdx/MDXComponents.jsx';

const repo = 'https://github.com/chintan-02/regimpact-ai/blob/89cea6bedce85935c546d592d2e92d7d53e615fc/';
const registry =
  'https://github.com/chintan-02/triageai-esi-care-routing/blob/8af95ea72bfe595c4b0789ef352556d84e661bec/model_registry/esi_345_lightgbm_v2/reports/lightgbm_v2_test_metrics.json';
const trace = [
  [
    'Compare',
    'clause-comparison',
    'A shorter deadline',
    'In synthetic clause 4.2, a 72-hour reporting window becomes 24 hours. The comparison preserves both versions and the new receipt requirement.',
  ],
  [
    'Trace',
    'change-register',
    'Back to the source',
    'The analyst traces the obligation to version 2, page 43. Control REG-IR-01 is a candidate. A similarity score cannot show that the team can meet the new deadline.',
  ],
  [
    'Review',
    'viewer-review',
    'Defer and record',
    'The analyst defers the mapping until the control owner can confirm the shorter window. The reason survives refresh. A viewer can inspect the saved decision.',
  ],
];
function Node({ icon: Icon, title, children }) {
  return (
    <div className="system-node">
      <Icon aria-hidden="true" size={22} />
      <div>
        <strong>{title}</strong>
        <span>{children}</span>
      </div>
    </div>
  );
}
function Source({ href, children }) {
  return (
    <a className="engineering-link" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight size={15} />
    </a>
  );
}
export function SystemEvidence() {
  const [step, setStep] = useState(0);
  const [, file, title, body] = trace[step];
  return (
    <section className="system-evidence engineering-anchor" id="system-evidence">
      <p className="engineering-eyebrow">RegImpact AI / System architecture</p>
      <h2>Who can change a decision?</h2>
      <div className="system-pair">
        <div>
          <p>
            The review screen shows the evidence. The API checks whether the person can act on it. That
            separation matters even when the interface hides an action.
          </p>
          <h3>Why separate the workers?</h3>
          <p>
            Document ingestion and retrieval can take longer than a review request. A queue keeps that work
            off the interactive path, at the cost of tracking job state and retries.
          </p>
          <Source href={repo + 'docs/architecture.md'}>Inspect the architecture</Source>
        </div>
        <figure className="system-map">
          <Node icon={Monitor} title="Next.js">
            Review interface
          </Node>
          <ArrowDown size={18} />
          <Node icon={Server} title="FastAPI">
            Authorization and review rules
          </Node>
          <div className="branches">
            <div>
              <ArrowDown size={18} />
              <Node icon={Database} title="PostgreSQL">
                Records · pgvector
              </Node>
            </div>
            <div>
              <ArrowDown size={18} />
              <Node icon={Layers} title="Redis queue">
                Dramatiq workers
              </Node>
            </div>
          </div>
          <figcaption>Architecture diagram · selected application paths</figcaption>
        </figure>
      </div>
      <div className="trace-block">
        <p className="engineering-eyebrow">Data flow / Synthetic local walkthrough</p>
        <h3>Follow a single change</h3>
        <div className="trace-controls" role="group" aria-label="Walkthrough step">
          {trace.map(([name], i) => (
            <button type="button" key={name} aria-pressed={step === i} onClick={() => setStep(i)}>
              {i + 1} · {name}
            </button>
          ))}
        </div>
        <div className="trace-layout">
          <ExpandableImage
            src={'/images/regimpact-walkthrough/' + file + '.png'}
            alt={'RegImpact AI · ' + title}
            label={title}
            imageClassName="w-full"
          />
          <div aria-live="polite">
            <h4>{title}</h4>
            <p>{body}</p>
            <Link className="engineering-link" to="/case-studies/regimpact-ai#verified-local-walkthrough">
              Read the case study <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
      <div className="guard-row">
        <div>
          <p className="engineering-eyebrow">Failure mode / Access control</p>
          <h3>A viewer attempts a write</h3>
          <p>
            The local role test permits reading the decision and rejects a write with HTTP 403. This checks
            the application boundary with test identities.
          </p>
          <Source href={repo + 'apps/api/tests/test_reviewer_walkthrough.py'}>Read the role test</Source>
        </div>
        <div>
          <p className="engineering-eyebrow">Release boundary / 2 Sep 2026</p>
          <h3>What staging demonstrated</h3>
          <p>
            The v0.5.0 run deployed the API and workers to Azure staging. The local walkthrough came later.
            Current uptime and production approval remain unverified.
          </p>
          <Link className="engineering-link" to="/writing/regimpact-azure-deployment">
            Read the deployment account <ArrowRight size={15} />
          </Link>
        </div>
      </div>
      <div id="registry-results">
        <p className="engineering-eyebrow">TriageAI / Evaluation evidence</p>
        <h3>What the average hides</h3>
        <p>
          On our SAIT team’s offline test, the weakest class scored well below the average. I integrated the
          model into the review workflow. These results precede human review.
        </p>
        <EvaluationScorecard
          items={[
            { label: 'Macro F1', value: '70.37%', detail: 'ESI 3, 4 and 5' },
            { label: 'ESI 5 F1', value: '54.70%', detail: 'Weakest class' },
            { label: 'ESI 3 → 5', value: '0.68%', detail: 'Of true ESI 3 cases' },
            { label: 'ESI 3 → 5 count', value: '215', detail: 'Offline predictions' },
          ]}
          note="LightGBM v2 registry · 8af95ea. The model card reports different values. Split and run reconciliation is pending. Educational use only, without clinical validation."
        />
        <div className="evidence-links">
          <Source href={registry}>Inspect the registry</Source>
          <Link className="engineering-link" to="/writing/lightgbm-vs-xgboost">
            Read the model comparison <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
