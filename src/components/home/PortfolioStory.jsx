import './homepage-refinement.css';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Code2, Search, Users } from 'lucide-react';
const principles = [
  {
    icon: Check,
    title: 'Evaluate beyond accuracy.',
    text: 'Inspect class-level errors, failure cases and evaluation limitations before trusting model predictions.',
    project: 'TriageAI',
    action: 'Inspect model evaluation',
    href: '/case-studies/triageai#model-evaluation-and-calibration',
  },
  {
    icon: Code2,
    title: 'Give code clear authority.',
    text: 'Let models interpret intent while deterministic code validates constraints and controls execution.',
    project: 'Product Finder AI Agent',
    action: 'Inspect tool execution',
    href: '/case-studies/product-finder-ai-agent#how-a-search-works',
  },
  {
    icon: Search,
    title: 'Ground answers in evidence.',
    text: 'Connect answers to source documents and decline questions when the available evidence is insufficient.',
    project: 'PolicyGPT Enterprise',
    action: 'Inspect retrieval and refusal',
    href: '/case-studies/policygpt-enterprise#unsupported-answer-safety',
  },
  {
    icon: Users,
    title: 'Keep decisions accountable.',
    text: 'Separate AI-generated recommendations from authorized human decisions and maintain reviewable records.',
    project: 'RegImpact AI',
    action: 'Inspect authorization and review',
    href: '/case-studies/regimpact-ai#verified-local-walkthrough',
  },
];
export function EngineeringApproach() {
  return (
    <section id="engineering-decisions" className="folio-section approach-section">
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
            <p>I combine AI capabilities with software engineering, measurable evaluation, explicit safeguards and human accountability.</p>
            <Link className="text-link" to="/engineering#system-evidence">
              Explore the architecture and evidence <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="principle-grid">
          {principles.map((p) => (
            <article key={p.title}>
              <div className="principle-top">
                <p.icon size={23} aria-hidden="true" />
              </div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <Link to={p.href}>
                <span>{p.project}</span>
                <span>{p.action}&nbsp;<ArrowUpRight size={14} aria-hidden="true" /></span>
              </Link>
            </article>
          ))}
        </div>
        <Link className="decision-feature" to="/engineering#triageai-iam-verification">
          <span>IN PRACTICE / AI-ASSISTED ENGINEERING</span>
          <div>
            <strong>The smoke test contradicted the AI recommendation.</strong>
            <p>An example of using verification rather than assumptions to make an engineering decision.</p>
          </div>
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
    'Building the technical foundation.',
    'Computer Science and Engineering',
    'My Bachelor of Engineering in Computer Science and Engineering at Gujarat Technological University gave me a foundation in programming, databases and software engineering.',
  ],
  [
    '2021–2024',
    'Turning requirements into software.',
    'Professional Web Development',
    'At Divyaraj Design, I built and tested responsive interfaces. At Dreamview Technology, I translated client requirements into web applications, integrated REST APIs and deployed updates.',
  ],
  [
    '2025',
    'Understanding business operations.',
    'Supply Chain and Logistics',
    'At MacEwan University, I earned a non-credit Professional Development Certificate in Supply Chain Management & Logistics. I studied how inventory data and risk shape operational decisions.',
  ],
  [
    '2026',
    'Connecting machine learning to software systems.',
    'Integrated Artificial Intelligence',
    'At SAIT, I studied applied ML, NLP and evaluation for my Post-Diploma Certificate in Integrated Artificial Intelligence. I integrated LightGBM into our team’s TriageAI application.',
  ],
  [
    'Now',
    'Building with the whole system in mind.',
    'Applied AI Engineering Projects',
    'My personal projects span applied ML, retrieval-augmented generation and agent workflows. I build Python backends with safeguards that keep consequential decisions under human review.',
  ],
];
export function PortfolioStory() {
  return (
    <section id="my-path" className="folio-section story-section">
      <div className="folio-wrap story-layout">
        <div className="story-intro">
          <p className="folio-kicker">04 / MY BACKGROUND</p>
          <h2>
            A foundation in software.
            <br />A future in <em>applied AI.</em>
          </h2>
          <p>
            My background combines computer science, professional software development, business operations and applied artificial intelligence. I bring these perspectives together to build practical AI systems.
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
