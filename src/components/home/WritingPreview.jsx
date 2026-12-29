import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { fieldNotes, writingItems } from '../../data/writing.js';

export function WritingPreview() {
  return (
    <section id="field-notes" className="folio-section notes-section">
      <div className="folio-wrap">
        <div className="folio-section-head">
          <div>
            <p className="folio-kicker">05 / FIELD NOTES</p>
            <h2>What the build<br /><em>taught me.</em></h2>
          </div>
          <Link className="text-link" to="/writing">All writing <ArrowUpRight size={17} /></Link>
        </div>
        <div className="notes-list">
          {fieldNotes.map(({ slug, summary }, index) => {
            const article = writingItems.find(item => item.slug === slug);
            return (
              <Link key={slug} to={article.route}>
                <span className="note-number">0{index + 1}</span>
                <div>
                  <span className="story-meta">{article.tags.slice(0, 2).join(' / ')}</span>
                  <h3>{article.title}</h3>
                  <p>{summary}</p>
                </div>
                <ArrowUpRight size={24} />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
