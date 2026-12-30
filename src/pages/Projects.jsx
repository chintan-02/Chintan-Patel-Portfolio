import { Link } from 'react-router-dom';
import { ResponsiveImage } from '../components/ui/ResponsiveImage.jsx';
import { roadmap, labels } from '../data/portfolioMap.js';
import { projects, catalogProjects } from '../data/projects.js';
import { SectionHeader } from '../components/ui/SectionHeader.jsx';
import { ProjectCard } from '../components/projects/ProjectCard.jsx';
import { Reveal } from '../components/ui/Reveal.jsx';
import { PortfolioMap } from '../components/projects/PortfolioMap.jsx';

export function Projects() {
  const flagshipProjects = catalogProjects(projects).map((project) => {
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
        <PortfolioMap />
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
            {roadmap.map(({ slug, title, maturity, summary }) => (
              <article key={slug} className="card">
                <span className="folio-kicker">{labels[maturity]}</span>
                <h3>{title}</h3>
                <p>{summary}</p>
                {slug === 'regimpact-companion' && (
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
