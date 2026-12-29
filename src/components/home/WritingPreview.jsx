import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { writingItems } from '../../data/writing.js';
const slugs=['regimpact-secure-ai-companion','regimpact-human-ai-evaluation','regimpact-azure-deployment'];
// These summaries apply only to the three homepage links.
const summaries = {
  'regimpact-secure-ai-companion': 'I designed delegated access and citation checks for a proposed agent. The first milestone focused on securing the RegImpact API.',
  'regimpact-human-ai-evaluation': 'I compared model labels with one blinded human review of 70 clauses. Independent adjudication is still pending.',
  'regimpact-azure-deployment': 'How I resolved identity, database and deployment failures during the September 2026 Azure staging release.',
};
export function WritingPreview(){return <section id="field-notes" className="folio-section notes-section"><div className="folio-wrap"><div className="folio-section-head"><div><p className="folio-kicker">05 / FIELD NOTES</p><h2>What the build<br /><em>taught me.</em></h2></div><Link className="text-link" to="/writing">All writing <ArrowUpRight size={17}/></Link></div><div className="notes-list">{slugs.map((slug,i)=>{const a=writingItems.find(x=>x.slug===slug);return <Link key={slug} to={a.route}><span className="note-number">0{i+1}</span><div><span className="story-meta">{a.tags.slice(0,2).join(' / ')}</span><h3>{a.title}</h3><p>{summaries[slug] ?? a.description}</p></div><ArrowUpRight size={24}/></Link>})}</div></div></section>}
