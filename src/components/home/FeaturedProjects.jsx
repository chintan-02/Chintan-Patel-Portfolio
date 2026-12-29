import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { ResponsiveImage } from '../ui/ResponsiveImage.jsx';
import { projects } from '../../data/projects.js';
// The full Work catalog uses the independent featured flag and order.
const entries = projects.filter((p) => p.homepage?.order).sort((a, b) => a.homepage.order - b.homepage.order);
export function FeaturedProjects() {
  return (
    <section id="selected-work" className="folio-section combined-work">
      <div className="folio-wrap">
        <div className="folio-section-head">
          <div>
            <p className="folio-kicker">02 / SELECTED WORK</p>
            <h2>
              Different problems.
              <br />
              Complete <em>systems.</em>
            </h2>
          </div>
          <p>
            Three decisions behind the software. Trace a regulatory change, review a triage suggestion or
            check the source of a policy answer.
          </p>
        </div>
        <div className="combined-projects">
          {entries.map((p, index) => {
            const item = p.homepage;
            return (
              <article
                className={index === 0 ? 'combined-project flagship' : 'combined-project secondary-study'}
                key={p.slug}
              >
                <div className="combined-visual">
                  <Link className="screen-link" to={p.caseStudyUrl} aria-label={`View ${p.title} case study`}>
                    <div className="screen-chrome">
                      ● ● ● <span>{p.title}</span>
                      <ArrowUpRight size={15} />
                    </div>
                    <div className="combined-screen">
                      <ResponsiveImage
                        src={p.homepageVisual.src}
                        alt={p.homepageVisual.alt}
                        sizes="(min-width:1024px) 530px, 90vw"
                      />
                    </div>
                    <p className="capture-note">
                      {index === 0 ? 'Local walkthrough' : 'Product capture'}
                      <span>{index === 0 ? 'Synthetic data' : item.status}</span>
                    </p>
                  </Link>
                </div>
                <div className="combined-copy">
                  <p className="folio-kicker">
                    0{index + 1} / {item.category}
                  </p>
                  <p className="release-label">● {item.status}</p>
                  <h3>{p.title}</h3>
                  <p className="project-subtitle">{item.subtitle}</p>
                  <p className="project-description">{item.description}</p>
                  <div className="combined-metrics">
                    {item.metrics.map(({ value, label }) => (
                      <div key={value}>
                        <strong>{value}</strong>
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="project-tags">
                    {p.homepage.stack.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <p className="scope-note">{item.scope}</p>
                  <div className="combined-actions">
                    <Link className="folio-primary" to={p.caseStudyUrl}>
                      View case study <ArrowUpRight size={16} />
                    </Link>
                    <a
                      className="folio-secondary"
                      href={p.liveUrl || p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {p.liveUrl ? 'Try demo' : 'GitHub'} <ArrowUpRight size={16} />
                    </a>
                    {p.liveUrl && (
                      <a className="text-link" href={p.githubUrl} target="_blank" rel="noopener noreferrer">
                        GitHub <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                  {p.slug === 'regimpact-ai' && (
                    <Link className="text-link" to="/engineering#staging-lifecycle">
                      Inspect the staging release <ArrowRight size={15} />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        <Link to="/projects" className="more-work">
          <span>THE FULL COLLECTION</span>
          <strong>All projects</strong>
          <ArrowUpRight size={20} />
        </Link>
      </div>
    </section>
  );
}
