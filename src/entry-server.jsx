/* eslint-disable react-refresh/only-export-components -- Build-only server entry; never loaded by the browser. */
import React from 'react';
import { renderToString } from 'react-dom/server';
import { MDXProvider } from '@mdx-js/react';
import App from './App.jsx';
import { mdxComponents } from './components/mdx/MDXComponents.jsx';

// Eager imports are isolated to this build-only entry. Browser routes stay lazy.
import { Home } from './pages/Home.jsx';
import { Projects } from './pages/Projects.jsx';
import { CaseStudy } from './pages/CaseStudy.jsx';
import { Engineering } from './pages/Engineering.jsx';
import { Writing } from './pages/Writing.jsx';
import { Article } from './pages/Article.jsx';
import { About } from './pages/About.jsx';
import { Contact } from './pages/Contact.jsx';
import { Privacy } from './pages/Privacy.jsx';
import { NotFound } from './pages/NotFound.jsx';
const studyModules = import.meta.glob('/src/content/case-studies/*.mdx', { eager: true, import: 'default' });
const articleModules = import.meta.glob('/src/content/writing/*.mdx', { eager: true, import: 'default' });
function StaticCaseStudy() { return <CaseStudy studyModules={studyModules} />; }
function StaticArticle() { return <Article articleModules={articleModules} />; }
const pages = { Home, Projects, CaseStudy: StaticCaseStudy, Engineering, Writing, Article: StaticArticle, About, Contact, Privacy, NotFound };

export function render(location) {
  return renderToString(
    <React.StrictMode><MDXProvider components={mdxComponents}><App location={location} pages={pages} /></MDXProvider></React.StrictMode>
  );
}
