import { useSyncExternalStore } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import { projects } from '../../data/projects.js';
import { portfolioRoles, roleEvidence } from '../../data/roleEvidence.js';
import { resolveSelection, selectionPath, shareUrl } from '../../lib/roleSelection.js';
import { ShareEvidence } from './ShareEvidence.jsx';
import '../../styles/role-explorer.css';

// React Router supplies updates. Hydrate the static default before applying a shared query.
const subscribe = () => () => {};
const serverSearch = () => null;

export function RoleExplorer() {
  const location = useLocation();
  const navigate = useNavigate();
  const search = useSyncExternalStore(subscribe, () => location.search, serverSearch);
  const { role, skill } = resolveSelection(search ?? '');
  const evidence = roleEvidence[skill];
  const project = projects.find(item => item.slug === evidence.projectSlug);
  const url = shareUrl(role, skill);

  function select(nextRole, nextSkill = nextRole.evidence[0]) {
    if (role === nextRole && skill === nextSkill) return;
    navigate(selectionPath(nextRole, nextSkill, location.search), { state: { roleSelection: true } });
  }

  return (
    <section id="explore-by-role" data-ready={search !== null || undefined} className="folio-section role-explorer" aria-labelledby="role-explorer-heading">
      <div className="folio-wrap">
        <div className="folio-section-head">
          <div>
            <p className="folio-kicker">EXPLORE BY ROLE</p>
            <h2 id="role-explorer-heading">Your role.<br />The relevant <em>evidence.</em></h2>
          </div>
          <p>Start with the work you are hiring for. Follow a skill to the implementation, the engineering decision, and its limits.</p>
        </div>
        <div className="role-explorer-roles" role="group" aria-label="Choose an engineering focus">
          {portfolioRoles.map((item) => (
            <button key={item.id} type="button" aria-pressed={role.id === item.id} aria-controls="role-evidence-detail" onClick={() => role !== item && select(item)}>
              {item.label}
            </button>
          ))}
        </div>
        <p className="role-explorer-description">{role.description}</p>
        <div className="role-explorer-frame">
          <div className="role-explorer-picker">
            <ShareEvidence key={url} url={url} />
            <div className="role-explorer-menu" role="group" aria-label={`${role.label} project evidence`}>
              {role.evidence.map((id) => {
                const item = roleEvidence[id];
                const source = projects.find((entry) => entry.slug === item.projectSlug);
                return (
                  <button key={id} type="button" aria-pressed={id === skill} aria-controls="role-evidence-detail" onClick={() => select(role, id)}>
                    <span><strong>{item.label}</strong><small>{source.title}</small></span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
          <div id="role-evidence-detail" className="role-explorer-detail" aria-live="polite" aria-atomic="true">
            <div className="role-explorer-detail-head"><span>{evidence.category}</span><span>{project.title}</span></div>
            <h3>{evidence.title}</h3>
            <p className="role-explorer-summary">{evidence.summary}</p>
            <div className="role-explorer-decision"><h4>Engineering decision</h4><p>{evidence.decision}</p></div>
            <div className="project-tags">{evidence.stack.map((item) => <span key={item}>{item}</span>)}</div>
            <div className="role-explorer-proof"><h4>What you can inspect</h4><p>{evidence.proof}</p></div>
            <p className="role-explorer-boundary"><strong>Scope & limits</strong> {evidence.boundary}</p>
            <div className="role-explorer-actions">
              {project.caseStudyUrl
                ? <Link id="role-study" state={{ roleOrigin: location.key, roleAction: 'study' }} className="folio-primary" to={project.caseStudyUrl}>Read case study <ArrowRight size={16} aria-hidden="true" /></Link>
                : <a className="folio-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Try the demo <ArrowUpRight size={16} aria-hidden="true" /></a>}
              <a className="folio-secondary" href={evidence.evidenceUrl ?? project.githubUrl} target="_blank" rel="noopener noreferrer">{evidence.evidenceLabel ?? "Inspect source"} <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
            {evidence.writingUrl && <Link id="role-walkthrough" state={{ roleOrigin: location.key, roleAction: 'walkthrough' }} className="role-explorer-walkthrough" to={evidence.writingUrl}>{evidence.writingLabel} <ArrowRight size={14} aria-hidden="true" /></Link>}
          </div>
        </div>
      </div>
    </section>
  );
}
