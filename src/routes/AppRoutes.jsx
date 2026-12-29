import { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { PageShell } from '../components/layout/PageShell.jsx';

function RouteFallback() {
  return (
    <div className="px-6 py-24 text-center font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint">
      Loading
    </div>
  );
}

export function AppRoutes({ pages }) {
  const { Home, Projects, CaseStudy, Engineering, Writing, Article, About, Contact, Privacy, NotFound } = pages;
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<PageShell />}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/case-studies" element={<Navigate to="/projects" replace />} />
          <Route path="/case-studies/:slug" element={<CaseStudy />} />
          <Route path="/engineering" element={<Engineering />} />
          <Route path="/writing" element={<Writing />} />
          <Route path="/writing/:slug" element={<Article />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
