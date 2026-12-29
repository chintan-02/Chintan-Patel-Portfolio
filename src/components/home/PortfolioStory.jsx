import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Code2, Search, Users } from 'lucide-react';
const principles = [
  {
    icon: Check,
    title: 'Evaluate the behavior.',
    text: 'Class-level errors, retrieval support, and failure cases matter as much as the happy path.',
    project: 'TriageAI',
    href: '/case-studies/triageai',
  },
  {
    icon: Code2,
    title: 'Give code clear authority.',
    text: 'Use deterministic tools for facts and filters. Keep a model’s role explicit and bounded.',
    project: 'Product Finder',
    href: '/case-studies/product-finder-ai-agent',
  },
  {
    icon: Search,
    title: 'Make the source visible.',
    text: 'A claim should lead back to a document, an evaluation artifact, or a reviewable change.',
    project: 'PolicyGPT',
    href: '/case-studies/policygpt-enterprise',
  },
  {
    icon: Users,
    title: 'Keep people in the loop.',
    text: 'Consequential decisions need an authorized reviewer, understandable context, and a record.',
    project: 'RegImpact AI',
    href: '/case-studies/regimpact-ai',
  },
];
export function EngineeringApproach() {
  return (
    <section className="folio-section approach-section">
      <div className="folio-wrap">
        <div className="folio-section-head">
          <div>
            <p className="folio-kicker">03 / ENGINEERING DECISIONS</p>
            <h2>
              Good AI needs
              <br />
              good <em>judgment.</em>
            </h2>
          </div>
          <div>
            <p>I use AI in the work. I stay accountable for the decisions.</p>
            <Link className="text-link" to="/engineering#system-evidence">
              Explore the architecture and evidence <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="principle-grid">
          {principles.map((p, i) => (
            <article key={p.title}>
              <div className="principle-top">
                <p.icon size={23} />
                <span>0{i + 1}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <Link to={p.href}>
                {p.project} <ArrowUpRight size={14} />
              </Link>
            </article>
          ))}
        </div>
        <Link className="decision-feature" to="/engineering#triageai-iam-verification">
          <span>IN PRACTICE / AI-ASSISTED ENGINEERING</span>
          <strong>The smoke test contradicted the AI recommendation.</strong>
          <span>
            Read the TriageAI IAM walkthrough <ArrowUpRight size={18} />
          </span>
        </Link>
      </div>
    </section>
  );
}
const path = [
  [
    '2019',
    'A foundation in software.',
    'Computer Science Engineering · GTU · India',
    'Programming, databases, and software development gave me the tools to start building.',
  ],
  [
    '2021–2024',
    'Learning to deliver.',
    'Web Development · India',
    'At Divyaraj Design and Dreamview Technology, I worked on web applications around requirements, implementation, and delivery.',
  ],
  [
    '2025',
    'Understanding the operation.',
    'Supply Chain & Logistics · MacEwan University · Canada',
    'I studied the processes behind decisions: inventory, risk, operational data, and the people using it.',
  ],
  [
    '2026',
    'Connecting models to products.',
    'Integrated Artificial Intelligence · SAIT · Canada',
    'Applied ML, NLP, evaluation, and responsible AI brought the model and software sides of my work together.',
  ],
  [
    'NOW',
    'Building with the whole system in mind.',
    'Personal AI Engineering Projects',
    'Healthcare intake, regulatory analysis, and policy retrieval—each with its own evaluation and operating boundaries.',
  ],
];
export function PortfolioStory() {
  return (
    <section id="my-path" className="folio-section story-section">
      <div className="folio-wrap story-layout">
        <div className="story-intro">
          <p className="folio-kicker">04 / MY BACKGROUND</p>
          <h2>
            Not a straight line.
            <br />A connected <em>one.</em>
          </h2>
          <p>
            Software taught me how to build. Operations taught me to ask why. AI brought those questions
            together.
          </p>
          <img
            className="story-portrait"
            src="/chintan-portrait.webp"
            alt="Chintan Patel"
            width="800"
            height="800"
            loading="lazy"
          />
          <Link className="text-link" to="/about">
            More about me <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="story-timeline">
          {path.map(([year, title, meta, body]) => (
            <article key={year}>
              <span className="story-year">{year}</span>
              <div>
                <p className="story-meta">{meta}</p>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
