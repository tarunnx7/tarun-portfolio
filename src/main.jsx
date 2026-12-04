import React from "react";
import { createRoot } from "react-dom/client";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Database, Layers3, Terminal, ExternalLink, CheckCircle2 } from "lucide-react";
import "./style.css";

const profile = {
  name: "Tarun Kumar",
  role: "Full Stack Software Engineer",
  email: "tarun3k51@gmail.com",
  github: "https://github.com/tarunnx7",
  linkedin: "https://www.linkedin.com/in/tarun-kumar-7a0548277/",
  resume: "/resume.pdf"
};

const projects = [
  {
    number: "01",
    name: "HireFlow",
    label: "FEATURED PROJECT",
    description: "An AI-powered recruitment and talent management platform that brings job tracking, candidate management, application workflows, and recruitment analytics into one system.",
    details: ["Job, candidate & application workflows", "Interview scheduling and recruitment analytics", "Modular-monolith architecture", "Docker-based local environment & GitHub Actions"],
    stack: ["React", "TypeScript", "Vite", "Python", "FastAPI", "SQLAlchemy", "MySQL", "Redis", "Docker"],
    featured: true,
    github: "https://github.com/tarunnx7/hireflow",
    demo: "https://hireflow-j-5da3.vercel.app/"
  },
  {
    number: "02",
    name: "Personal Finance Manager",
    label: "FULL-STACK APPLICATION",
    description: "A Python command-line personal finance manager for recording income and expenses, maintaining transactions, and reviewing financial summaries.",
    details: ["Add, view, edit & delete transactions", "Calculate income, expenses & balance", "Analyse spending by category"],
    stack: ["Python", "SQLite", "SQL"],
    github: "https://github.com/tarunnx7/personal-finance-manager",
    demo: ""
  },
  {
    number: "03",
    name: "Linkly — URL Shortener",
    label: "BACKEND-FOCUSED WEB APPLICATION",
    description: "A URL-shortening service that generates compact links and redirects visitors to their original destinations, backed by persistent MongoDB storage.",
    details: ["Short ID generation for URLs", "HTTP redirection to original links", "Separated routes, controllers & models"],
    stack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "EJS", "Nanoid"],
    github: "https://github.com/tarunnx7/linkly",
    demo: "https://url-shortner-2-7dai.onrender.com/"
  }
];

const skillGroups = [
  { icon: Code2, title: "Frontend", items: ["React", "TypeScript", "JavaScript", "Vite", "HTML & CSS"] },
  { icon: Terminal, title: "Backend", items: ["Python", "FastAPI", "Node.js", "Express", "REST APIs"] },
  { icon: Database, title: "Data & Storage", items: ["SQL", "MySQL", "MongoDB", "SQLAlchemy", "Alembic"] },
  { icon: Layers3, title: "Engineering", items: ["Git & GitHub", "Docker", "Postman", "Testing", "API Design"] }
];

function Header() {
  const [open, setOpen] = React.useState(false);
  const links = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Contact", "#contact"]];
  return <header className="header"><a className="brand" href="#home">tk<span>.</span></a>
    <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? "nav open" : "nav"}>{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a className="nav-cta" href={profile.resume} target="_blank">Resume <ArrowUpRight size={14}/></a></nav>
  </header>;
}

function App() {
  return <><Header/>
    <main id="home">
      <section className="hero section-wrap">
        <div className="hero-copy">
          <div className="availability"><span className="pulse"/> OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES</div>
          <p className="eyebrow">HELLO, I'M {profile.name.toUpperCase()}</p>
          <h1>I build things<br/>for the <span>web.</span></h1>
          <p className="hero-text">A full stack software engineer focused on building practical, reliable products — from thoughtful user interfaces to well-structured backend systems.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="text-link" href="#contact">Let's connect <ArrowDown size={15}/></a></div>
          <div className="hero-social"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href={`mailto:${profile.email}`}><Mail size={17}/> Email</a></div>
        </div>
        <div className="hero-visual" aria-label="Decorative code illustration">
          <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
          <div className="code-card"><div className="code-top"><span/><span/><span/><small>developer.ts</small></div><div className="code-body">
            <p><i>01</i><b>const</b> developer = {"{"}</p><p><i>02</i>&nbsp; name: <em>'Tarun'</em>,</p><p><i>03</i>&nbsp; focus: <em>'Full Stack'</em>,</p><p><i>04</i>&nbsp; mindset: <em>'Build. Learn. Iterate.'</em></p><p><i>05</i>{"}"};</p><br/><p><i>06</i><b>developer</b>.build();<span className="cursor">▍</span></p></div></div>
          <div className="float-tag tag-a"><span>⌘</span> Clean code</div><div className="float-tag tag-b"><span>✳</span> Curious by nature</div>
          <div className="visual-glow"/>
        </div>
        <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span/></a>
      </section>

      <section className="section section-wrap" id="about">
        <div className="section-heading"><p className="eyebrow">01 / ABOUT</p><h2>Developer by craft.<br/><span>Problem-solver by nature.</span></h2></div>
        <div className="about-grid"><p className="about-lead">I enjoy turning complex problems into simple, usable software.</p><div className="about-copy"><p>I'm an Electronics and Computer Engineering graduate and full stack software engineer who likes understanding how products work end to end. I work across frontend interfaces, backend services, databases, and the engineering practices that connect them.</p><p>My approach is practical: understand the problem, design a clear solution, build in small steps, test what matters, and keep improving.</p><div className="about-facts"><div><strong>01</strong><span>Product-minded</span></div><div><strong>02</strong><span>End-to-end thinking</span></div><div><strong>03</strong><span>Always learning</span></div></div></div></div>
      </section>

      <section className="section section-wrap" id="skills">
        <div className="section-heading"><p className="eyebrow">02 / TOOLKIT</p><h2>Tools I use to<br/><span>bring ideas to life.</span></h2></div>
        <div className="skills-grid">{skillGroups.map(group => <article className="skill-card" key={group.title}><div className="skill-icon"><group.icon size={20}/></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section className="section section-wrap projects-section" id="projects">
        <div className="section-heading project-heading"><div><p className="eyebrow">03 / SELECTED WORK</p><h2>Projects with a<br/><span>purpose.</span></h2></div><p className="heading-note">A few things I've designed, built, debugged, and learned from.</p></div>
        <div className="projects-list">{projects.map(project => <article className={project.featured ? "project-card featured" : "project-card"} key={project.number}>
          <div className="project-number">{project.number}</div><div className="project-main"><div className="project-label">{project.label}</div><h3>{project.name}</h3><p className="project-description">{project.description}</p><div className="project-details">{project.details.map(d => <span key={d}><CheckCircle2 size={14}/>{d}</span>)}</div><div className="project-stack">{project.stack.map(s => <span key={s}>{s}</span>)}</div></div>
          <div className="project-links"><a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub`}><Github size={19}/></a>{project.demo && <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`}><ExternalLink size={18}/></a>}<span className="project-arrow"><ArrowUpRight size={22}/></span></div>
        </article>)}</div>
        <div className="case-study">
          <div className="case-study-top"><span className="eyebrow">FEATURED CASE STUDY</span><span className="case-study-status">ACTIVE DEVELOPMENT</span></div>
          <h3>Engineering HireFlow beyond the interface.</h3>
          <p className="case-study-intro">HireFlow is organised as a modular monolith, with a React and TypeScript frontend, a FastAPI backend, and supporting data services. Its repository includes Docker Compose configuration and GitHub Actions workflows.</p>
          <div className="case-study-grid">
            <div><span>01 / ARCHITECTURE</span><strong>Modular monolith</strong><p>Organised application layers and recruitment workflows within a single backend application.</p></div>
            <div><span>02 / DATA LAYER</span><strong>Relational persistence</strong><p>SQLAlchemy models and Alembic migrations support structured recruitment data and schema changes.</p></div>
            <div><span>03 / ENGINEERING</span><strong>Build & validation</strong><p>Docker-based development, automated tests, API validation, and CI workflows.</p></div>
          </div>
          <div className="case-study-actions"><a href="https://github.com/tarunnx7/hireflow" target="_blank" rel="noreferrer">Explore source code <Github size={15}/></a><a href="https://hireflow-j-5da3.vercel.app/" target="_blank" rel="noreferrer">View live project <ExternalLink size={15}/></a></div>
        </div>
      </section>

      <section className="section section-wrap approach">
        <div className="section-heading"><p className="eyebrow">04 / HOW I WORK</p><h2>Good software is<br/><span>built with intention.</span></h2></div>
        <div className="process-grid">{[["01","Understand","Clarify the problem, users, and requirements before jumping into code."],["02","Structure","Think through architecture, data models, APIs, and the trade-offs."],["03","Build & test","Ship in focused increments and validate behaviour with tests."],["04","Refine","Review feedback, improve quality, and document what matters."]].map(([n,t,d])=><div className="process-item" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>

      <section className="contact-section section-wrap" id="contact"><p className="eyebrow">05 / GET IN TOUCH</p><h2>Have a problem<br/>worth <span>solving?</span></h2><p className="contact-copy">I'm interested in opportunities where I can contribute, learn, and build useful software with a great team.</p><a className="button button-primary contact-button" href={`mailto:${profile.email}`}>Say hello <ArrowUpRight size={17}/></a><div className="contact-bottom"><span>OR FIND ME HERE</span><div><a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13}/></a></div></div></section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home">tk<span>.</span></a><span>Designed & built with care.</span><span>© {new Date().getFullYear()} {profile.name}</span></footer>
  </>;
}

createRoot(document.getElementById("root")).render(<App/>);