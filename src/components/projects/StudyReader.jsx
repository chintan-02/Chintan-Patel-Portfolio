import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { List, ChevronDown } from 'lucide-react';
import { ExpandableImage } from '../ui/VisualProof.jsx';

function Capture({ src, alt }) {
  return <ExpandableImage src={src} alt={alt} label={alt} imageClassName="w-full rounded-card" />;
}
function Paragraph({ children }) {
  return children?.type === Capture ? <figure>{children}</figure> : <p>{children}</p>;
}
function sectionId(label) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Expose section targets in the initial HTML as well as the interactive reader.
function StudyHeading({ children, id }) {
  return (
    <h2 id={id ?? (typeof children === 'string' ? sectionId(children) : undefined)} tabIndex={-1}>
      {children}
    </h2>
  );
}

const evidence = /verif|evaluat|walkthrough|test|evidence|limitation|architecture/i;
export function StudyReader({ Study, project }) {
  const article = useRef(null);
  const [items, setItems] = useState([]);
  useLayoutEffect(() => {
    const headings = [...article.current.querySelectorAll('h2')];
    const used = new Set();
    setItems(
      headings.map((el, i) => {
        const label = el.textContent.trim();
        const key = el.id || sectionId(label);
        el.id = used.has(key) ? key + '-' + i : key;
        el.tabIndex = -1;
        used.add(el.id);
        return { label, id: el.id };
      })
    );
  }, []);
  const shortcuts = items.filter((x) => evidence.test(x.label));
  const chosen =
    project.slug === 'regimpact-ai'
      ? items.filter((x) =>
          [
            'verified-local-walkthrough',
            'architecture',
            'verified-v0-5-0-release',
            'current-limitations',
          ].includes(x.id)
        )
      : shortcuts.slice(0, 4);
  return (
    <>
      <nav className="study-guide" aria-label="Study sections">
        <details>
          <summary>
            <List size={17} />
            On this page <ChevronDown size={15} />
          </summary>
          <div>
            {items.map((x) => (
              <Link
                key={x.id}
                to={'#' + x.id}
                onClick={(e) => {
                  e.currentTarget.closest('details').open = false;
                }}
              >
                {x.label}
              </Link>
            ))}
          </div>
        </details>
        <div>
          {chosen.map((x) => (
            <Link key={x.id} to={'#' + x.id}>
              {x.label}
            </Link>
          ))}
        </div>
      </nav>
      <div className="prose-ai" ref={article}>
        <Study project={project} components={{ img: Capture, p: Paragraph, h2: StudyHeading }} />
      </div>
    </>
  );
}
