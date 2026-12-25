import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowUpRight, BrainCircuit, BriefcaseBusiness,
  CheckCircle2, Code2, Database, ExternalLink, FileText,
  Github, GraduationCap, Layers3, Linkedin, Mail, Menu, Microscope,
  Network, X, Zap,
} from 'lucide-react';
import './style.css';

type Project = {
  name: string;
  kind: string;
  description: string;
  contribution: string;
  stack: string[];
  note?: string;
  metric?: string;
  github?: string;
  githubLabel?: string;
  demo?: string;
  contributionLabel?: string;
};

const projects: Project[] = [
  {
    name: 'PulseWire',
    kind: 'Full-stack product · AI-powered news platform',
    description: 'An AI-powered news platform that brings multi-category news feeds, article reading, bookmarks and reading history into one place. It also supports AI-generated summaries, RAG-powered article Q&A and news discovery.',
    contribution: 'Worked across news aggregation and integration, backend services, MongoDB persistence, authentication and AI-powered reading features. The project has been developed in stages, with implementation status tracked in the repository.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB Atlas', 'Gemini API', 'JWT', 'RAG'],
    note: 'Featured project',
    github: 'https://github.com/Mohd-Abd-Khan/pulsewire',
  },
  {
    name: 'TechQuiz AI',
    kind: 'Generative AI · Full-stack assessment platform',
    description: 'A full-stack AI assessment platform for technical practice. It uses Gemini to generate structured quizzes, supports interactive tutoring, tracks performance and creates personalised PDF study notes.',
    contribution: 'Worked on Gemini-powered structured question generation, schema-validated JSON responses, validation and API retry/failover handling. The repository also documents the platform architecture and assessment workflows.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'Zod'],
    github: 'https://github.com/Mohd-Abd-Khan/TechQuiz_AI',
    demo: 'https://tech-quiz-ai-liard.vercel.app',
  },
  {
    name: 'Rate Limiter API Gateway',
    kind: 'Backend systems · API gateway',
    description: 'An Express-based API gateway that applies Redis-backed rate limiting before forwarding requests to upstream services. It supports five algorithms, request logging, per-client statistics and a lightweight monitoring console.',
    contribution: 'The implementation covers fixed-window, sliding-window log, sliding-window counter, token-bucket and leaky-bucket strategies, with Redis-backed state, reverse proxying and automated tests.',
    stack: ['Node.js', 'Express 5', 'Redis', 'ioredis', 'http-proxy-middleware', 'Winston'],
    note: 'Backend systems',
    github: 'https://github.com/Mohd-Abd-Khan/rate-limiter-gateway',
  },
  {
    name: 'AnswerGate — RAG System',
    kind: 'AI engineering · Retrieval-augmented generation',
    description: 'A retrieval system designed to give language models relevant evidence before they generate an answer. It combines semantic and keyword search, merges candidate results and reranks them before constructing the final context.',
    contribution: 'Worked on dense retrieval with BGE embeddings, BM25 search, Reciprocal Rank Fusion, cross-encoder reranking and an abstention path for questions that the retrieved evidence cannot support.',
    stack: ['Python', 'BGE Embeddings', 'BM25', 'RRF', 'Cross-Encoder', 'RAG'],
    metric: 'Recorded evaluation: Hit@3 · 99.14%',
    github: 'https://github.com/Mohd-Abd-Khan/answergate-rag',
  },
  {
    name: 'Energy Market Intelligence & Forecasting',
    kind: 'Data engineering · Time-series forecasting',
    description: 'A Python platform for analysing weekly US energy prices across WTI crude oil, natural gas and gasoline, with data-quality checks, statistical analysis and short-horizon forecasts.',
    contribution: 'Built the EIA data-ingestion workflow, anomaly checks using a rolling Hampel filter and four-week Z-scores, and SQLite persistence. Forecasts use ARIMA(1,1,1) with an eight-week horizon and 95% confidence intervals.',
    stack: ['Python 3.11+', 'EIA API', 'Pandas', 'SQLite WAL', 'Hampel Filter', 'ARIMA'],
    github: 'https://github.com/Mohd-Abd-Khan/energy-market-intelligence',
  },
  {
    name: 'Blockchain-Based EHR Agentic AI',
    kind: 'Collaborative project · Healthcare technology',
    description: 'A team-built electronic health record system combining a permissioned blockchain foundation with AI-assisted patient-history and clinical-document workflows.',
    contribution: 'Contributed the Patient History / Timeline Agent: patient-scoped record checks, chronological timeline construction, non-diagnostic trend analysis, zero-PHI execution telemetry and automated tests. The linked pull request documents this specific contribution.',
    stack: ['Hyperledger Fabric', 'Node.js', 'Python', 'FastAPI', 'LangChain', 'RAG'],
    note: 'Team project',
    github: 'https://github.com/devbyhimans/Electronic_Health_Record_Blockchain/pull/7',
    githubLabel: 'View My Pull Request',
    contributionLabel: 'MY CONTRIBUTION · TEAM PROJECT',
  },
  {
    name: 'URL Shortener & Analytics',
    kind: 'Full-stack application · Link management',
    description: 'A MERN application for creating short links and managing the link-redirection workflow, with a companion interface for reviewing usage analytics.',
    contribution: 'Worked on the URL generation and link-management workflow, including the frontend experience and the supporting backend and database integration.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    github: 'https://github.com/Mohd-Abd-Khan/MERN-URL-SHORTENER',
    demo: 'https://frontend-1cdl.onrender.com',
  },
];

// Update these profile URLs and add your email before publishing.
const profileLinks = {
  github: 'https://github.com/Mohd-Abd-Khan',
  linkedin: 'https://www.linkedin.com/in/mohd-abdullah-khan-18407537b',
  leetcode: 'https://leetcode.com/u/Mohd-Abdullah-Khan/', // Add your exact LeetCode profile URL.
  gfg: 'https://www.geeksforgeeks.org/user/abdullah07/',
  email: 'mohdabdullahlko@gmail.com', // Add your professional email address.
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-index">0{index + 1}</span>
        {project.note && <span className="project-note">{project.note}</span>}
      </div>
      <p className="project-kind">{project.kind}</p>
      <h3>{project.name}</h3>
      <p className="project-description">{project.description}</p>
      <div className="contribution-block">
        <span className="small-label">{project.contributionLabel ?? 'MY WORK'}</span>
        <p>{project.contribution}</p>
      </div>
      {project.metric && <div className="project-metric"><CheckCircle2 size={16} />{project.metric}</div>}
      <div className="project-actions">
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.githubLabel ?? 'Source code'} for ${project.name}`}>
            <Github size={15} />{project.githubLabel ?? 'Source Code'}
          </a>
        )}
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${project.name}`}>
            <ExternalLink size={15} />Live Demo
          </a>
        )}
      </div>
      <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [photoLoaded, setPhotoLoaded] = useState(false);

  const navItems = [
    ['About', '#about'], ['Research', '#research'], ['Projects', '#projects'],
    ['Experience', '#experience'], ['Contact', '#contact'],
  ];

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <div className="container nav-inner">
          <a className="brand" href="#top" aria-label="Mohd Abdullah Khan home">
            <span className="brand-mark">AK</span>
            <span className="brand-name">MOHD ABDULLAH KHAN</span>
          </a>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Get in touch <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section container">
          <div className="hero-content">
            <p className="eyebrow"><span className="eyebrow-dot" /> AI / ML ENGINEERING · APPLIED RESEARCH · SOFTWARE</p>
            <h1>I build thoughtful software around <span>real problems.</span></h1>
            <p className="hero-intro">
              I’m Mohd Abdullah Khan, an MCA student at NIT Warangal. I work across applied machine learning research, retrieval systems and full-stack development — with a focus on understanding the problem and building something that works in practice.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#research">Explore my work <ArrowDown size={17} /></a>
              <a className="button button-secondary" href="#contact">Contact me <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-facts" aria-label="Profile facts">
              <div><GraduationCap size={17} /><span>MCA · NIT Warangal</span></div>
              <div><Code2 size={17} /><span>600+ coding problems</span></div>
              <div><MapPinIcon /><span>India</span></div>
            </div>
          </div>

          <aside className="profile-panel" aria-label="Profile photo">
            <div className="profile-photo-frame">
              <div className={photoLoaded ? 'photo-placeholder photo-hidden' : 'photo-placeholder'}>
                <span className="placeholder-monogram">AK</span>
                <span className="placeholder-caption">PROFILE PHOTO</span>
              </div>
              <img
                className={photoLoaded ? 'profile-photo is-loaded' : 'profile-photo'}
                src="/ItsMe.jpeg"
                alt="Portrait of Mohd Abdullah Khan"
                onLoad={() => setPhotoLoaded(true)}
                onError={() => setPhotoLoaded(false)}
              />
            </div>
            <div className="profile-panel-caption">
              <div><span className="small-label">A LITTLE ABOUT MY WORK</span><strong>Research-minded. Product-focused.</strong></div>
              <span className="profile-mark"><BrainCircuit size={21} /></span>
            </div>
            {!photoLoaded && <p className="photo-help">Add your picture as <code>public/profile.jpg</code>.</p>}
          </aside>
          <div className="hero-bottom-note"><span>01</span><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></div>
        </section>

        <section className="intro-strip">
          <div className="container intro-strip-inner">
            <span>WHAT I CARE ABOUT</span>
            <p>Clear thinking <i>·</i> Useful machine learning <i>·</i> Reliable software <i>·</i> Continuous learning</p>
          </div>
        </section>

        <section className="section container about-section" id="about">
          <div className="section-heading-row">
            <div><p className="section-label">02 / ABOUT</p><h2>A little about <span>me.</span></h2></div>
            <p className="section-summary">I enjoy working where analysis meets implementation.</p>
          </div>
          <div className="about-content">
            <div className="about-main-copy">
              <p>I’m currently pursuing a Master of Computer Applications at the National Institute of Technology, Warangal. Before that, I studied Mathematics, which shaped the way I approach technical problems: break them down, understand the assumptions and work through the details.</p>
              <p>My projects have taken me from time-series anomaly detection in Open-RAN networks to RAG pipelines, AI-assisted applications and backend systems. I like being involved in the full process — understanding the use case, working with the data, designing the logic and making the software usable.</p>
            </div>
            <div className="about-side-card">
              <span className="small-label">HOW I APPROACH A PROBLEM</span>
              <ol>
                <li><span>01</span> Understand the problem and constraints.</li>
                <li><span>02</span> Test ideas with data and small experiments.</li>
                <li><span>03</span> Build, evaluate and improve the solution.</li>
              </ol>
            </div>
          </div>
        </section>

        <section className="section container research-section" id="research">
          <div className="research-heading">
            <p className="section-label">03 / RESEARCH WORK</p>
            <h2>Studying how false network signals can be <span>detected.</span></h2>
            <p>My research internship focused on false KPI injection in Open-RAN / SDN networks. The work involved analysing network KPIs, creating controlled corruption patterns and evaluating temporal models against labelled data.</p>
          </div>
          <div className="research-details">
            <div className="research-details-head">
              <div className="research-icon"><Microscope size={22} /></div>
              <div><span className="small-label">RESEARCH INTERN · MAY–JULY 2026</span><h3>AI-Based Anomaly Detection in Open-RAN Networks</h3></div>
            </div>
            <div className="research-body-grid">
              <div>
                <h4>What I worked on</h4>
                <ul className="research-list">
                  <li>Analysed KPI relationships and temporal behaviour in the OpenIreland O-RAN dataset.</li>
                  <li>Created controlled false-KPI injection patterns: bias, scaling, spike, gradual drift and persistent shift.</li>
                  <li>Prepared labelled train, validation and test data and evaluated LSTM-based detection.</li>
                </ul>
              </div>
              <div className="research-metrics">
                <h4>Experiment snapshot</h4>
                <div className="metric-grid">
                  <div><strong>9,501</strong><span>poisoned observations</span></div>
                  <div><strong>569</strong><span>attack episodes</span></div>
                  <div><strong>47</strong><span>dataset columns</span></div>
                </div>
                <div className="model-result">
                  <span className="small-label">BEST RECORDED LSTM RESULT · mac_dl_cqi</span>
                  <strong>F1 0.4439 <i>·</i> PR-AUC 0.3893 <i>·</i> FPR 0.0053</strong>
                  <small>Recorded experimental result; not a production-performance claim.</small>
                </div>
              </div>
            </div>
            <div className="research-tags"><span>Open RAN</span><span>False KPI Injection</span><span>Temporal Modelling</span><span>Imbalanced Classification</span><span>PyTorch</span></div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="container">
            <div className="section-heading-row">
              <div><p className="section-label">04 / SELECTED PROJECTS</p><h2>Selected work across <span>AI and software.</span></h2></div>
              <p className="section-summary">Seven projects, ordered to show my research-to-engineering range. Open the source repositories or live demos to explore the implementation.</p>
            </div>
            <div className="featured-project-grid">
              {projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
            </div>
          </div>
        </section>

        <section className="section container experience-section" id="experience">
          <div className="section-heading-row">
            <div><p className="section-label">05 / EXPERIENCE & EDUCATION</p><h2>The path so <span>far.</span></h2></div>
            <p className="section-summary">Academic learning, research and practical development experience.</p>
          </div>
          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-date">MAY – JUL 2026</div>
              <div className="timeline-marker"><BriefcaseBusiness size={17} /></div>
              <div className="timeline-content"><span className="timeline-type">RESEARCH EXPERIENCE</span><h3>Research Intern — O-RAN Anomaly Detection</h3><p>Worked on false KPI injection experiments, labelled dataset preparation and temporal anomaly detection using network KPI data.</p><strong>NIT Warangal</strong></div>
            </article>
            <article className="timeline-item">
              <div className="timeline-date">2024 – 2027</div>
              <div className="timeline-marker"><GraduationCap size={18} /></div>
              <div className="timeline-content"><span className="timeline-type">POSTGRADUATE</span><h3>Master of Computer Applications (MCA)</h3><p>Building depth in computer applications, software engineering and applied computing.</p><strong>National Institute of Technology, Warangal · CGPA 7.94 / 10</strong></div>
            </article>
            <article className="timeline-item">
              <div className="timeline-date">2019 – 2022</div>
              <div className="timeline-marker"><GraduationCap size={18} /></div>
              <div className="timeline-content"><span className="timeline-type">UNDERGRADUATE</span><h3>Bachelor of Science — Mathematics</h3><p>Developed a foundation in mathematical reasoning and analytical problem-solving.</p><strong>Lucknow Christian Degree College · 65.58%</strong></div>
            </article>
          </div>
        </section>

        <section className="section skills-section">
          <div className="container">
            <div className="section-heading-row">
              <div><p className="section-label">06 / TECHNICAL TOOLKIT</p><h2>Technologies I’ve <span>worked with.</span></h2></div>
              <p className="section-summary">This is a practical overview of tools used across my projects and research. Experience varies by technology.</p>
            </div>
            <div className="skills-grid">
              <div className="skill-card"><Code2 /><h3>Languages</h3><p>C++ · Python · JavaScript · TypeScript · SQL</p></div>
              <div className="skill-card"><Layers3 /><h3>Web & backend</h3><p>React · Node.js · Express · FastAPI · REST APIs · Tailwind CSS</p></div>
              <div className="skill-card"><BrainCircuit /><h3>AI & machine learning</h3><p>PyTorch · Scikit-learn · LSTM · GRU · NLP · RAG · Gemini API</p></div>
              <div className="skill-card"><Database /><h3>Data & storage</h3><p>MongoDB · PostgreSQL · SQLite · Redis · Pandas</p></div>
              <div className="skill-card"><Network /><h3>Systems & infrastructure</h3><p>Docker · Linux · WSL2 · Git · Hyperledger Fabric · Mininet</p></div>
              <div className="skill-card"><Zap /><h3>Engineering practices</h3><p>API integration · Data validation · Model evaluation · ETL · Authentication</p></div>
            </div>
          </div>
        </section>

        <section className="section container profiles-section" id="profiles">
          <div className="section-heading-row">
            <div><p className="section-label">07 / ONLINE PROFILES</p><h2>Find me <span>around the web.</span></h2></div>
            <p className="section-summary">Code, problem-solving practice and professional updates.</p>
          </div>
          <div className="profile-links-grid">
            <a href={profileLinks.github} target="_blank" rel="noreferrer" className="profile-link-card"><Github /><span><strong>GitHub</strong><small>Projects and source code</small></span><ExternalLink /></a>
            <a href={profileLinks.linkedin} target="_blank" rel="noreferrer" className="profile-link-card"><Linkedin /><span><strong>LinkedIn</strong><small>Professional profile</small></span><ExternalLink /></a>
            {profileLinks.leetcode ? <a href={profileLinks.leetcode} target="_blank" rel="noreferrer" className="profile-link-card"><Code2 /><span><strong>LeetCode</strong><small>Problem-solving practice</small></span><ExternalLink /></a> : <div className="profile-link-card profile-link-pending"><Code2 /><span><strong>LeetCode</strong><small>Add your exact profile URL in src/main.tsx</small></span></div>}
            <a href={profileLinks.gfg} target="_blank" rel="noreferrer" className="profile-link-card"><FileText /><span><strong>GeeksforGeeks</strong><small>Coding practice profile</small></span><ExternalLink /></a>
          </div>
          <div className="achievement-line"><div className="achievement-number">600<span>+</span></div><div><strong>problems solved across LeetCode and GeeksforGeeks</strong><p>A combined count shared for my coding practice.</p></div></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <div><p className="section-label">08 / CONTACT</p><h2>Let’s build something <span>worthwhile.</span></h2><p className="contact-copy">I’m interested in thoughtful engineering teams, applied AI problems and opportunities where I can keep learning while contributing to real work.</p></div>
            <div className="contact-actions">
              {profileLinks.email ? <a className="button button-light" href={`mailto:${profileLinks.email}`}>Email me <Mail size={17} /></a> : <span className="email-pending">Add your professional email in <code>src/main.tsx</code> before publishing.</span>}
              <a className="contact-social" href={profileLinks.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand" href="#top"><span className="brand-mark">AK</span><span className="brand-name">MOHD ABDULLAH KHAN</span></a>
          <p>Designed with clarity. Built with care.</p>
          <a className="back-to-top" href="#top">Back to top <ArrowUpRight size={15} /></a>
        </div>
      </footer>
    </div>
  );
}

function MapPinIcon() {
  return <span className="pin-icon" aria-hidden="true">⌖</span>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
