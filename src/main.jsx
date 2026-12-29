import React, { lazy } from 'react';
import ReactDOM from 'react-dom/client';
import { MDXProvider } from '@mdx-js/react';
import App from './App.jsx';
import { mdxComponents } from './components/mdx/MDXComponents.jsx';
import { AppErrorBoundary } from './components/system/AppErrorBoundary.jsx';
import './styles/globals.css';

// Keep all dynamic page imports out of the build-only server graph.
const pages = {
  Home: lazy(() => import('./pages/Home.jsx').then((module) => ({ default: module.Home }))),
  Projects: lazy(() => import('./pages/Projects.jsx').then((module) => ({ default: module.Projects }))),
  CaseStudy: lazy(() => import('./pages/CaseStudy.jsx').then((module) => ({ default: module.CaseStudy }))),
  Engineering: lazy(() => import('./pages/Engineering.jsx').then((module) => ({ default: module.Engineering }))),
  Writing: lazy(() => import('./pages/Writing.jsx').then((module) => ({ default: module.Writing }))),
  Article: lazy(() => import('./pages/Article.jsx').then((module) => ({ default: module.Article }))),
  About: lazy(() => import('./pages/About.jsx').then((module) => ({ default: module.About }))),
  Contact: lazy(() => import('./pages/Contact.jsx').then((module) => ({ default: module.Contact }))),
  Privacy: lazy(() => import('./pages/Privacy.jsx').then((module) => ({ default: module.Privacy }))),
  NotFound: lazy(() => import('./pages/NotFound.jsx').then((module) => ({ default: module.NotFound }))),
};

const root = document.getElementById('root');
const app = (
  <React.StrictMode>
    <AppErrorBoundary>
      <MDXProvider components={mdxComponents}>
        <App pages={pages} />
      </MDXProvider>
    </AppErrorBoundary>
  </React.StrictMode>
);

if (root.dataset.prerendered === window.location.pathname.replace(/\/+$/, '') ||
    (root.dataset.prerendered === '/' && window.location.pathname === '/')) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}

import './styles/concept.css';
import './styles/portfolio.css';
