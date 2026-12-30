import { staging } from '../../data/projectEvidence.js';
import { ArrowUpRight, ArrowDown, MapPin } from 'lucide-react';
import { siteMeta } from '../../data/siteMeta.js';
export function Hero() {
  return (
    <section className="possibility-hero" aria-labelledby="possibility-title">
      <div className="folio-wrap">
        <div className="possibility-statement">
          <div className="hero-place">
            <MapPin size={15} strokeWidth={1.7} aria-hidden="true" />
            Edmonton, Alberta · Canada
          </div>
          <h1 id="possibility-title">
            From <em>possibility</em>
            <br />
            to practical AI.
          </h1>
          <p>
            I build AI-powered software, from Python APIs and data pipelines to evaluated models and
            human-reviewed workflows.
          </p>
          <div className="possibility-actions">
            <a className="folio-primary" href="#selected-work">
              Explore my work <ArrowDown size={17} />
            </a>
            <a className="hero-resume-link" href={siteMeta.resume} target="_blank" rel="noopener noreferrer">
              Resume (PDF) <ArrowUpRight size={17} />
            </a>
          </div>
          <a
            className="run-proof"
            href={staging.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>RegImpact AI v0.5.0 · Azure staging run</span>
            <time dateTime={staging.date}>
              2 September 2026 <ArrowUpRight size={14} />
            </time>
          </a>
        </div>
      </div>
      <div className="hero-landscape" aria-hidden="true">
        <img
          src="/images/hero-leap.webp"
          alt=""
          width="1679"
          height="937"
          fetchPriority="high"
          decoding="async"
        />
        <img
          className="hero-figure-highlight"
          src="/images/hero-leap.webp"
          alt=""
          width="1679"
          height="937"
          decoding="async"
        />
      </div>
      <div className="hero-scroll-cue" aria-hidden="true">
        Scroll <ArrowDown size={15} />
      </div>
    </section>
  );
}
