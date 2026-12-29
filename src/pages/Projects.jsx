import { Link } from 'react-router-dom';
import { ResponsiveImage } from '../components/ui/ResponsiveImage.jsx';
import { projects } from '../data/projects.js';
import { SectionHeader } from '../components/ui/SectionHeader.jsx';
import { ProjectCard } from '../components/projects/ProjectCard.jsx';
import { Reveal } from '../components/ui/Reveal.jsx';
import { PortfolioMap } from '../components/projects/PortfolioMap.jsx';

const inProgress = [
  [
    'RegImpact Companion',
    'Development foundation',
    'Local token checks are implemented. Read-only investigations of permitted sources are planned. No connected demo is available.',
  ],
  [
    'RegImpact Model Engine',
    'Planned',
    'An optional provider for model adaptation, evaluation and inference. It would have no authority to write review decisions.',
  ],
  [
    'AssetPulse AI',
    'Development foundation',
    'Project setup and quality checks are in place. Predictive maintenance evaluation is still ahead.',
  ],
  ['FinPulse AI', 'Planned', 'A proposed SQL and experimentation project using synthetic data.'],
];
export function Projects() {
  const flagshipProjects = projects
    .filter((project) => project.featured)
    .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99))
    .map((project) => {
      const summary = project.homepage;
      if (!summary?.description) return project;
      return {
        ...project,
        status: summary.status,
        description: summary.description + ' ' + summary.scope,
        metrics: project.slug === 'triageai' ? summary.metrics : project.metrics,
      };
    });
  return (
    <section className="px-6 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1100px]">
        <SectionHeader
          as="h1"
          eyebrow="Work"
          title="Explore the products and the engineering behind them."
          description="Start with a published case study or see which projects are still in development."
        />
        <nav aria-label="Jump to a project" className="work-index">
          {flagshipProjects.map((p) => (
            <a key={p.slug} href={'#' + p.slug}>
              {p.title}
            </a>
          ))}
          <a href="#roadmap">In development & planned</a>
        </nav>
        <PortfolioMap roadmap={inProgress} />
        <h2 id="published-studies" className="work-heading">
          Published case studies
        </h2>
        <div className="grid gap-8">
          {flagshipProjects.map((project, index) => (
            <div id={project.slug} className="project-stop" key={project.slug}>
              <Reveal delay={index * 0.04}>
                {project.slug === 'resumeiq' ? (
                  <div className="resume-preview card">
                    <Link to={project.caseStudyUrl} aria-label="Open ResumeIQ case study">
                      <ResponsiveImage
                        src={project.homepageVisual.src}
                        alt="ResumeIQ fit map showing evidence from the source document"
                        className="w-full rounded-panel border border-line"
                      />
                    </Link>
                    <ProjectCard project={project} />
                  </div>
                ) : (
                  <ProjectCard project={project} />
                )}
              </Reveal>
            </div>
          ))}
        </div>
        <section className="roadmap" id="roadmap">
          <h2 className="work-heading">In development & planned</h2>
          <p>
            These four projects have no published case study yet. RegImpact AI controls permissions and stores
            review decisions. Integration with Companion and Model Engine is planned.
          </p>
          <div>
            {inProgress.map(([name, state, description]) => (
              <article key={name} className="card">
                <span className="folio-kicker">{state}</span>
                <h3>{name}</h3>
                <p>{description}</p>
                {name === 'RegImpact Companion' && (
                  <Link className="text-link" to="/writing/regimpact-secure-ai-companion">
                    Read the Companion design note →
                  </Link>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
