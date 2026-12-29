import { BarChart3, ExternalLink, Mail, ShieldCheck } from 'lucide-react';
import { siteMeta } from '../data/siteMeta.js';

export function Privacy() {
  return (
    <section className="px-6 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-accent">
            Privacy
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[1.03] tracking-[-0.045em] text-ink">
            Privacy on this portfolio.
          </h1>
          <p className="mt-6 text-lg leading-8 text-ink-muted">
            You can read my work without an account. This site has no advertising, tracking pixels
            or client-side analytics scripts. Here’s what happens when you visit or share a page.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          <section className="card p-6 sm:p-7">
            <div className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-[rgb(var(--accent-rgb)/0.08)] text-accent">
              <BarChart3 className="h-5 w-5" />
            </div>
            <h2 className="mt-5 font-display text-xl font-semibold text-ink">Hosting and preferences</h2>
            <p className="mt-3 text-sm leading-7 text-ink-muted">
              Netlify hosts the site and processes requests, including your IP address and the
              requested URL. Netlify Web Analytics can use request logs to report aggregate visits
              and traffic sources when enabled.
            </p>
            <p className="mt-4 text-sm leading-7 text-ink-muted">
              The portfolio saves your theme in browser local storage. You can clear it in your
              browser’s site settings. The app does not set analytics cookies.
            </p>
            <p className="mt-4 text-sm leading-7 text-ink-muted">
              Explore by Role puts the selected role and skill in the URL. Anyone you share the
              link with can see them. The copy button writes the link to your clipboard when
              you select it and your browser allows it.
            </p>
          </section>

          <section className="card p-6 sm:p-7">
            <div className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-[rgb(var(--accent-rgb)/0.08)] text-accent">
              <ExternalLink className="h-5 w-5" />
            </div>
            <h2 className="mt-5 font-display text-xl font-semibold text-ink">External services</h2>
            <p className="mt-3 text-sm leading-7 text-ink-muted">
              The main site requests typefaces from Google Fonts when pages load. Your browser
              sends Google your IP address and request details even if you never follow a link.
            </p>
            <p className="mt-4 text-sm leading-7 text-ink-muted">
              GitHub, LinkedIn and external project demos have their own privacy practices.
              Use synthetic examples in demos and keep sensitive information out of them.
            </p>
            <p className="mt-4 text-sm leading-7 text-ink-muted">
              My downloadable Resume is a public PDF with professional and contact details.
              Email links open your email app. If you send a message, your address and message
              are handled through our email providers.
            </p>
          </section>
        </div>

        <section className="mt-5 rounded-panel border border-[rgb(var(--accent-rgb)/0.24)] bg-[rgb(var(--accent-rgb)/0.06)] p-6 shadow-card sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[rgb(var(--accent-rgb)/0.28)] bg-[rgb(var(--accent-rgb)/0.1)] text-accent">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-ink">Privacy questions</h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-ink-muted">
                Contact me with questions about this website or information you’ve shared with me.
              </p>
              <a
                href={`mailto:${siteMeta.email}`}
                className="mt-4 inline-flex items-center gap-2 rounded-card border border-accent bg-accent px-4 py-2.5 text-sm font-bold text-[#0A0A0F] transition-all hover:-translate-y-0.5 hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-base"
              >
                <Mail className="h-4 w-4" />
                {siteMeta.email}
              </a>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
