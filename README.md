# Chintan Patel — Applied AI Engineer · Software Developer

<div align="center">

![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![MDX](https://img.shields.io/badge/Content-MDX-1B1F24?style=flat-square&logo=mdx&logoColor=white)
![Three.js](https://img.shields.io/badge/3D-React_Three_Fiber-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Netlify](https://img.shields.io/badge/Deployment-Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)

**Software and applied AI projects, with implementation details, evaluation results and limitations.**

[Live Portfolio](https://chintanpatel.dev/) ·
[GitHub Profile](https://github.com/chintan-02) ·
[LinkedIn](https://www.linkedin.com/in/chintan-patel-ai/)

</div>

---

## Overview

This repository contains my personal AI/ML engineering portfolio.

The site is designed to show more than project titles or screenshots. It connects each flagship project to:

- the problem being solved
- the architecture and data flow
- model and system design decisions
- evaluation evidence
- safety and responsible AI boundaries
- implementation details
- deployment status
- current limitations
- next engineering steps

The portfolio combines a modern React interface with structured project data, MDX case studies, technical writing, interactive 3D visuals, responsive themes, and Netlify deployment.

---

## Portfolio Goals

The site is built to help technical recruiters, hiring managers, engineers, and collaborators quickly understand:

- what I have built
- which parts are working today
- how the systems are architected
- how I evaluate models beyond accuracy
- where human review and safety controls are used
- which capabilities are completed, experimental, or planned
- how I communicate technical work clearly

I’m looking for Applied AI Engineer, Python Backend Developer, Full-Stack AI Engineer and Software Developer roles across Canada. I’m also interested in machine learning, generative AI and agentic AI engineering.

---

## Live Site

| Resource | Link |
|---|---|
| Portfolio | [chintan-patel-ai.netlify.app](https://chintanpatel.dev/) |
| GitHub | [github.com/chintan-02](https://github.com/chintan-02) |
| LinkedIn | [linkedin.com/in/chintan-patel-ai](https://www.linkedin.com/in/chintan-patel-ai/) |

The site is deployed through Netlify as a client-side React application.

---

## Portfolio operations

- Production deployment uses Netlify, with private Netlify Web Analytics based
  on aggregate CDN request logs; no client-side analytics library is added.
- Production builds prerender the React pages so readers and crawlers can
  access content and metadata before React runs.
- Netlify supplies production security headers and a report-only CSP while
  browser compatibility is validated before enforcement.
- `/privacy` explains analytics, external links, email, and public downloads.
- A keyboard skip link targets the main page content, and a root error boundary
  provides safe reload and homepage recovery actions.
- GitHub Actions runs install, lint, build, and whitespace checks. Dependabot
  checks npm and GitHub Actions dependencies weekly without automatic merging.
- Run the local checks with the pinned Python environment shown below.

### Crawler-visible metadata

The production build generates six intermediate Vite shells for Engineering
and the five case studies. `npm run validate:meta:shell` checks them before
prerendering replaces their bodies. The build then runs `npm run validate:meta`
against the final React pages, sitemap and independent static profile.
React updates metadata separately during browser navigation.

To run lint, the production build and the metadata regression tests locally,
install the Node dependencies first, then use the pinned Python environment.

```bash
uv run --python 3.12 --with-requirements requirements.txt npm run check
npm run validate:meta
npm run test:meta
```

After deployment, inspect the metadata returned without browser JavaScript:

```bash
curl -sL https://chintanpatel.dev/case-studies/triageai | rg '<title>|canonical|og:url|og:image|twitter:image'
curl -sL https://chintanpatel.dev/case-studies/policygpt-enterprise | rg '<title>|canonical|og:url|og:image|twitter:image'
curl -sL https://chintanpatel.dev/case-studies/resumeiq | rg '<title>|canonical|og:url|og:image|twitter:image'
curl -I https://chintanpatel.dev/case-studies/policygpt
```

For LinkedIn, open [Post Inspector](https://www.linkedin.com/post-inspector/),
submit each canonical case-study URL, choose **Inspect** or **Re-inspect**, and
confirm the route-specific title, description, image, and final canonical URL.

---

## Flagship Projects

### TriageAI / SympDirect

**ESI Clinical Intake & Care Routing Assistant**

A healthcare AI clinical decision-support workflow for structured intake and ESI care routing.

The project combines:

- React and TypeScript clinical workflow
- FastAPI backend
- LightGBM V2 ESI 3/4/5 inference
- evidence-linked Clinical Intake NLP Safety Layer
- editable clinician review before prediction
- transparent safety-rule escalation
- clinician accept and override review
- SQLAlchemy persistence
- reviewed NLP evidence in the audit trail
- assessment detail and dashboard workflows
- prediction latency tracking
- backend-generated PDF summaries with reviewed NLP evidence

Cloud delivery: Netlify frontend, Cloud Run API, Neon PostgreSQL/Alembic, owner-scoped sessions, private GCS reports, hourly cleanup and verified operational email alerts.

Verified model evidence:

| Metric | Value |
|---|---:|
| Accuracy | **78.32%** |
| Macro F1 | **70.37%** |
| Weighted F1 | **78.88%** |
| ESI 5 F1 | **54.70%** |
| Unsafe ESI 3→5 downgrade rate | **0.68%** |
| Model features | **273** |

> TriageAI is positioned as clinical decision support, not diagnosis or autonomous medical decision-making.

[Live Demo](https://triageai-chintan-staging.netlify.app/) · [Case Study](https://chintanpatel.dev/case-studies/triageai) ·
[Repository](https://github.com/chintan-02/triageai-esi-care-routing)

---

### PolicyGPT Enterprise

**Production-Style Evidence Intelligence for Policy Documents**

PolicyGPT Enterprise v0.3.0 is a production-style policy RAG system that makes document identity, provenance, answerability, controlled failure, evaluation, and release-like local deployment part of the product contract.

The project includes:

- Next.js Documents, Ask, Evaluation, and System workspaces
- server-side BFF and FastAPI evidence API
- PostgreSQL document identity and lifecycle metadata
- SHA-256 duplicate prevention and atomic source storage
- page-aware PyMuPDF extraction and metadata-rich chunking
- local SentenceTransformer embeddings
- persistent ChromaDB evidence retrieval
- calibrated answerability and evidence gating
- page-level citations
- generated-answer, citation-only, and unsupported states
- versioned 16-case RAG evaluation
- request IDs, structured logs, liveness, and readiness
- Alembic migrations and a four-service Docker Compose release profile

Verified v0.3.0 evidence:

| Metric | Value |
|---|---:|
| Controlled benchmark cases | **16** |
| Answer-readiness accuracy | **100%** |
| Expected-page retrieval hit rate | **100%** |
| Backend tests | **230** |
| Frontend tests | **128** |

> The benchmark values describe one controlled local provider-disabled run. Supported cases returned citation-only evidence, so generated-answer quality was not evaluated. This is not a cloud-production or real-company deployment claim.

[Case Study](https://chintanpatel.dev/case-studies/policygpt-enterprise) ·
[Repository](https://github.com/chintan-02/policygpt-enterprise)

---

### ResumeIQ

**Evidence-Grounded Resume Tailoring**

Maps each job requirement to the exact resume passage that supports it, grades how strong that evidence is, and
checks drafted bullets so they never claim more than the evidence shows.

- requirement extraction from untrusted job postings, with instruction-like lines removed and reported
- evidence matching with exact citation offsets and evidence-strength grading (aware, used, built, owned)
- tailor plan, resume checklist, privacy mode, and report export
- PDF, DOCX, and TXT uploads read in memory, with contact details masked
- optional Claude drafting behind a deterministic claim checker; edits require a fresh check before approval
- versioned synthetic holdouts frozen before each version, plus audited live-model runs
- Next.js on Vercel, FastAPI on Cloud Run, Secret Manager, GitHub Actions

Matcher v3 scored 0.77 macro-F1 on 34 synthetic held-out cases. Claim checker v3 blocked 20/20 overstated drafts
and wrongly blocked 3/20 honest drafts on its holdout. Labels are AI-drafted and the sets are small.

[Case Study](https://chintanpatel.dev/case-studies/resumeiq) ·
[Live Demo](https://resumeiq-chintan.vercel.app/demo) ·
[Repository](https://github.com/chintan-02/resumeiq)

---

## Case Study System

Project case studies are authored in MDX and rendered through reusable React components.

Current case studies:

- TriageAI
- PolicyGPT Enterprise
- ResumeIQ

Each case study can present:

- project context
- problem statement
- architecture
- data flow
- model or retrieval pipeline
- evaluation metrics
- safety constraints
- technical stack
- design decisions
- limitations
- roadmap
- repository and demo links

Reusable MDX components include:

```jsx
<CaseStudyHero />
<ArchitectureBlock />
<MetricCard />
<TechStackBlock />
```

This approach keeps long-form technical content separate from page-layout code while preserving a consistent visual system.

---

## Technical Writing

The portfolio includes an MDX-based technical writing section tied directly to project decisions.

Current topics include:

- FastAPI uploads, transactional outboxes and worker recovery
- single-agent tool constraints and user consent
- evidence-gated RAG and provider failure
- LightGBM selection, class-level errors and human review
- historical Azure staging and proposed drift monitoring

The writing section is intended to demonstrate:

- technical reasoning
- model-selection judgment
- system-design understanding
- responsible AI awareness
- ability to explain complex ideas clearly

---

## Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Framework | React 19 | Component-driven user interface |
| Build system | Vite 8 | Development server and production bundling |
| Styling | Tailwind CSS v4 | Utility styling and CSS-first design tokens |
| Routing | React Router DOM 7 | Client-side route handling |
| Content | MDX | Case studies and technical articles |
| Animation | Framer Motion | Page and scroll transitions |
| 3D rendering | React Three Fiber and Three.js | Interactive point-cloud background |
| Smooth scrolling | Lenis | Controlled page scrolling |
| Icons | Lucide React | Consistent icon system |
| Hosting | Netlify | Static deployment and SPA routing |
| Code quality | ESLint | JavaScript and React linting |

---

## Application Architecture

```text
Browser
  │
  ▼
React SPA
  │
  ├── Global Page Shell
  │     ├── Navbar
  │     ├── Footer
  │     ├── Social Links
  │     ├── Smooth Scrolling
  │     ├── Theme Provider
  │     └── Optional 3D Scene
  │
  ├── Route Pages
  │     ├── Home
  │     ├── Projects
  │     ├── Case Studies
  │     ├── Writing
  │     ├── About
  │     ├── Contact
  │     └── Not Found
  │
  ├── Structured Data
  │     ├── Projects
  │     ├── Skills
  │     ├── Experience
  │     ├── Education
  │     ├── Writing Metadata
  │     └── Site Metadata
  │
  └── MDX Content
        ├── Project Case Studies
        └── Technical Articles
```

### Content flow

```text
src/data/*.js
      ↓
Page and reusable UI components
      ↓
Rendered portfolio content
```

```text
src/content/*.mdx
      ↓
Vite MDX loader
      ↓
CaseStudy and Article routes
      ↓
Rendered long-form content
```

---

## Pages and Routes

| Route | Purpose |
|---|---|
| `/` | Main portfolio landing page |
| `/projects` | Flagship project overview |
| `/case-studies` | Case-study index |
| `/case-studies/triageai` | TriageAI case study |
| `/case-studies/policygpt-enterprise` | PolicyGPT Enterprise case study |
| `/case-studies/resumeiq` | ResumeIQ case study |
| `/writing` | Technical writing index |
| `/writing/:slug` | Individual technical article |
| `/about` | Professional background and current focus |
| `/contact` | Contact methods and opportunity context |
| `/privacy` | Privacy and aggregate analytics disclosure |
| `*` | Custom not-found page |

---

## Design System

The site uses a custom visual system called **Observatory**.

### Dark theme

The default theme uses:

- deep-space background surfaces
- warm amber accents
- violet depth highlights
- cinematic display typography
- transparent layered panels
- restrained motion
- technical mono labels

### Light theme

The optional light theme remaps the same design tokens to:

- warm cream backgrounds
- charcoal text
- bronze accents
- deeper plum highlights

Theme state is stored in the browser and applied before the first React paint to reduce incorrect-theme flashing.

### Typography

| Role | Typeface |
|---|---|
| Primary UI | Inter |
| Display headings | Space Grotesk |
| Cinematic accent heading | Fraunces |
| Code and technical labels | JetBrains Mono |

### Reusable visual primitives

The interface uses shared components for:

- buttons
- badges
- cards
- project cards
- technology chips
- section headers
- scroll reveals
- layout shells
- MDX case-study blocks

---

## Interactive 3D Background

The portfolio includes a code-generated point-cloud scene built with React Three Fiber and Three.js.

The scene:

- uses multiple Gaussian point clusters
- responds subtly to scroll position
- supports pointer parallax
- uses theme-specific particle palettes
- changes blending behavior between dark and light themes
- is lazy-loaded as a separate bundle
- uses fewer particles on mobile and touch devices
- falls back to a static visual when WebGL is unavailable
- respects reduced-motion preferences

```text
Scene Gate
  ├── WebGL available and motion allowed
  │      ↓
  │   Lazy-load React Three Fiber canvas
  │      ↓
  │   Render interactive point cloud
  │
  └── WebGL unavailable or reduced motion requested
         ↓
      Render static CSS fallback
```

The 3D scene is decorative. It is kept behind readable content and is not required for navigation or understanding the site.

---

## Theme and Motion Accessibility

The site includes several accessibility-oriented behaviors:

- `prefers-reduced-motion` support
- static fallback when animated 3D should not run
- motion-aware custom cursor behavior
- cursor disabled for touch or coarse-pointer devices
- keyboard-accessible links and buttons
- semantic page structure
- high-contrast dark and light themes
- visible focus states
- descriptive image alternative text
- route-level scroll reset
- theme persistence without relying only on operating-system defaults

Accessibility is treated as an ongoing engineering responsibility rather than a completed certification claim.

---

## Performance Approach

The portfolio uses several strategies to reduce unnecessary runtime work:

- route-oriented component structure
- lazy loading for the Three.js scene
- static fallback for unsupported WebGL environments
- reduced particle count on mobile devices
- MDX content compiled at build time
- static data modules for portfolio content
- optimized Netlify static deployment
- production build through Vite
- reusable components to avoid duplicated page logic

Exact bundle sizes can change as content and dependencies evolve, so the README does not treat a single local build measurement as a permanent performance guarantee.

---

## Project Structure

```text
Chintan-Patel-Portfolio/
├── public/
│   ├── Chintan_Patel_Resume.pdf
│   ├── profile.JPG
│   ├── favicon.svg
│   ├── og-image.svg
│   └── _redirects
│
├── src/
│   ├── components/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── mdx/
│   │   ├── projects/
│   │   ├── three/
│   │   └── ui/
│   │
│   ├── content/
│   │   ├── case-studies/
│   │   │   ├── triageai.mdx
│   │   │   ├── policygpt.mdx
│   │   │   └── resumeiq.mdx
│   │   └── writing/
│   │
│   ├── data/
│   │   ├── projects.js
│   │   ├── writing.js
│   │   ├── skills.js
│   │   ├── experience.js
│   │   ├── education.js
│   │   ├── proof.js
│   │   ├── navLinks.js
│   │   └── siteMeta.js
│   │
│   ├── lib/
│   │   ├── themeStore.jsx
│   │   ├── scrollStore.js
│   │   ├── motion.js
│   │   └── utils.js
│   │
│   ├── pages/
│   ├── routes/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── netlify.toml
├── package.json
├── vite.config.js
└── README.md
```

---

## Local Development

### Requirements

- Node.js 24
- npm
- uv for running the build with Python 3.12 and the Pillow pin in `requirements.txt`

### Clone the repository

```bash
git clone https://github.com/chintan-02/Chintan-Patel-Portfolio.git
cd Chintan-Patel-Portfolio
```

### Install dependencies

```bash
npm ci
```

### Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

### Run lint checks

```bash
npm run lint
```

### Create a production build

```bash
uv run --python 3.12 --with-requirements requirements.txt npm run build
```

The renderer logs its Python executable and Python and Pillow versions.
It writes both social JPEGs into `dist/` after Vite copies public files.
The source artwork stays in `public/`. The existing fallback font is used
when the requested DejaVu fonts are unavailable, so lettering may vary by host.

### Preview the production build

```bash
npm run preview
```

---

## Content Management

### Update personal metadata

Edit:

```text
src/data/siteMeta.js
```

This file contains:

- name
- professional title
- location
- email
- GitHub URL
- LinkedIn URL
- portfolio URL
- resume path
- availability statement

### Update projects

Edit:

```text
src/data/projects.js
```

Project data controls:

- title and category
- status
- description
- technology stack
- feature list
- metric cards
- pipeline steps
- repository link
- demo link
- case-study route

### Add a case study

1. Create an MDX file:

```text
src/content/case-studies/your-project.mdx
```

2. Register the file in the case-study route map.

3. Add the matching `caseStudyUrl` to `src/data/projects.js`.

### Add a technical article

1. Keep private drafts outside the public content tree. For a public article, create `src/content/writing/your-article.mdx`. Start with the body. The reader supplies the hero and generates contents links from unique, plain-text H2 headings.
2. In `src/data/writing.js`, use the filename stem as the stable slug. Supply a unique title and description, tags and published project slugs in `projects`. Use evidenced publication and revision dates only. The route, archive, metadata and prerender list derive from the record.
3. Link to primary evidence and reuse metrics from `src/data/projectEvidence.js`. Check the limitations and attribution in the article and its summary. Curate exactly three `fieldNotes` independently of archive order.
4. Build with `uv run --isolated --python 3.12 --with-requirements requirements.txt npm run check`. For a new URL, inspect the generated `dist/sitemap.xml` when the final check flags the stale mirror. Update `public/sitemap.xml` to match the reviewed output, rerun the check and run `npm run test:meta`. Verify direct entry, section links and Back in the production preview.

### Update the resume

Replace:

```text
public/Chintan_Patel_Resume.pdf
```

The site’s resume buttons reference this file.

---

## Deployment

The portfolio is deployed on Netlify.

The repository includes SPA redirect configuration so React Router can handle direct visits to nested routes.

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Netlify workflow

```text
Push to main
   ↓
Netlify build
   ↓
npm run build
   ↓
Publish dist/
   ↓
Live portfolio updated
```

For another static host:

```bash
npm run build
```

Upload the generated `dist/` directory according to the hosting provider’s static-site instructions.

---

## Engineering Decisions

### Structured data instead of repeated page text

Project, skill, education, and experience content is stored in centralized data modules. This reduces duplicated content across pages and makes updates easier to manage.

### MDX for long-form technical work

Case studies and writing articles use MDX because they need both readable content and reusable interactive React components.

### Decorative 3D kept separate from core navigation

The WebGL scene is lazy-loaded and has a static fallback. The portfolio remains usable without Three.js, animation, or WebGL.

### One theme system for CSS and 3D

A shared theme state keeps the React interface and Three.js visuals synchronized when users switch between dark and light modes.

### Evidence-focused project communication

Project content emphasizes:

- verified metrics
- architecture
- responsible AI boundaries
- human-review workflows
- limitations
- deployment status
- planned work

This avoids presenting prototypes as production systems or future features as completed experience.

---

## Current Limitations

- the portfolio is a client-side application without a content-management backend
- project content must be updated manually in data and MDX files
- the 3D scene increases optional JavaScript bundle size
- accessibility testing is ongoing and is not presented as formal certification
- there is no automated visual-regression suite yet
- there is no end-to-end browser test suite yet
- analytics and privacy controls depend on future implementation choices
- live project availability may depend on third-party hosting status
- project details must be kept synchronized with their source repositories

---

## Planned Improvements

- add automated component and route testing
- add end-to-end browser tests
- add automated accessibility checks
- add performance-budget checks
- add visual-regression testing
- add project screenshots and architecture diagrams where useful
- improve Open Graph previews for case studies
- add structured metadata for search engines
- keep project metrics and statuses synchronized with repository evidence
- continue refining mobile and reduced-motion experiences

---

## Accuracy and Honesty

This portfolio separates:

- completed project functionality
- experimental foundations
- deployment demonstrations
- future roadmap work

Project metrics should match their source repositories and saved evaluation artifacts.

The site does not claim that portfolio projects are production clinical, legal, compliance, or hiring systems. Each case study documents its decision-support boundaries and limitations.

The portfolio itself is a deployed frontend application and project communication system. It is not represented as a full multi-user SaaS platform.

---

## Author

**Chintan Patel**

Applied AI Engineer · Software Developer

Based in Edmonton, Alberta, Canada.

- [Portfolio](https://chintanpatel.dev/)
- [LinkedIn](https://www.linkedin.com/in/chintan-patel-ai/)
- [GitHub](https://github.com/chintan-02)
- [Email](mailto:patel.chintan380@gmail.com)

---

## License and Use

This repository contains personal portfolio content, project descriptions, visual design, and technical writing created for Chintan Patel’s professional portfolio.

The source code may be reviewed for learning and reference. Personal information, project narratives, written articles, and visual branding should not be redistributed or presented as another person’s work.
