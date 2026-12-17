import type { ReactElement } from "react";
import { ArrowRight, ArrowUpRight, Code2, GitBranch, Layers3, BriefcaseBusiness, Mail, Menu } from "lucide-react";
import { NetworkBackground } from "@/features/portfolio/components/network-background";
import { IntroLoader } from "@/features/portfolio/components/intro-loader";
import "./portfolio.css";

const technologies = ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "MongoDB"];
const projects = [
  { number: "01", name: "Cloth Hub", type: "CLOTHING STORE", description: "A live online clothing storefront.", color: "field", tags: ["EJS"], liveUrl: "https://cloth-hub-sigma.vercel.app", preview: "/images/cloth-hub-preview.png" },
  { number: "02", name: "Sweets & Nimko Web", type: "FOOD STOREFRONT", description: "A live web storefront for sweets and nimko.", color: "orbit", tags: ["TypeScript"], liveUrl: "https://sweets-and-n-imko-web.vercel.app", preview: "/images/sweets-nimko-preview.png" },
  { number: "03", name: "Student Management System", type: "EDUCATION PLATFORM", description: "A student management platform built with a React client and Express API.", color: "studio", tags: ["React", "Express", "MongoDB"], liveUrl: "https://student-management-system-six-lemon.vercel.app", preview: "/images/student-management-preview.png" },
  { number: "04", name: "Pharmacy-App", type: "PHARMACY APP", description: "A live pharmacy management application.", color: "state", tags: ["Next.js", "Express", "MongoDB"], liveUrl: "https://delightful-figolla-ae94de.netlify.app", preview: "/images/pharmacy-app-preview.png" },
  { number: "05", name: "Pharmacy_App", type: "WINDOWS PHARMACY APP", description: "A second pharmacy app repo with an offline desktop setup.", color: "orbit", tags: ["Next.js", "Express", "MongoDB"] },
  { number: "06", name: "Agentic AI Salman", type: "AI APPLICATION", description: "A live AI application built with TypeScript.", color: "field", tags: ["TypeScript"], liveUrl: "https://agentic-ai-salman.vercel.app", preview: "/images/agentic-ai-preview.png" },
  { number: "07", name: "Squid Sprint 1", type: "FULL-STACK PLATFORM", description: "A live pnpm workspace with a Next.js web app and Express API.", color: "studio", tags: ["Next.js", "Express", "TypeScript"], liveUrl: "https://squid-sprint-1-web.vercel.app", preview: "/images/squid-sprint-preview.png" }
];
const skills = ["TypeScript", "React & Next.js", "Node.js", "PostgreSQL", "Three.js", "Accessible UI", "Design systems", "Product thinking"];

const HomePage = (): ReactElement => (
  <main className="portfolio" id="top">
    <IntroLoader />
    <NetworkBackground />
    <header className="site-header">
      <a aria-label="Portfolio home" className="wordmark" href="#top"><span className="wordmark-mark">S</span><span>SALMAN.<span className="wordmark-light">DEV</span></span></a>
      <nav aria-label="Main navigation" className="main-nav"><a className="nav-current" href="#top">Home</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#work">Projects</a><a href="#journey">Journey</a><a href="#contact">Contact</a></nav>
      <a className="header-contact" href="#contact">Let’s talk <ArrowUpRight size={14} /></a>
      <a aria-label="Jump to projects" className="mobile-menu" href="#work"><Menu size={19} /></a>
    </header>

    <section aria-labelledby="hero-title" className="hero">
      <div className="hero-grid" />
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER</p>
        <h1 id="hero-title">I BUILD<br /><span className="gradient-word">DIGITAL&nbsp;</span><span className="violet-word">PRODUCTS</span></h1>
        <h2 className="hero-role">Software Engineer <span>|</span> Full-Stack Developer</h2>
        <p className="hero-summary">Crafting innovative web experiences with modern technologies and a passion for problem solving.</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">Explore Projects <ArrowRight size={16} /></a><a className="button button-outline" href="#contact">Contact Me <ArrowUpRight size={15} /></a></div>
      </div>
      <div aria-hidden="true" className="hero-art">
        <div className="art-halo halo-one" /><div className="art-halo halo-two" />
        <img alt="" aria-hidden="true" className="twirl-image" src="/images/twirl-circle-motion.jfif" />
        <div className="portal-ring"><i /><i /><i /><i /></div>
        <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
        <div className="portrait-space"><img alt="Salman, software developer" className="profile-photo" src="/images/salman-profile-navy-cutout.png" /></div>
        <div className="crystal crystal-one"><i /><i /><i /></div>
        <div className="crystal crystal-two"><i /><i /><i /></div>
        <div className="crystal crystal-three"><i /><i /><i /></div>
        <div className="crystal crystal-four"><i /><i /><i /></div>
        <div className="float-card card-code"><Code2 size={17} /><span>clean code<br /><b>good energy</b></span></div>
        <div className="float-card card-stack"><Layers3 size={17} /><span>ideas →<br /><b>interfaces</b></span></div>
        <span className="art-caption">FIG. 01 — CURIOSITY IN MOTION</span>
      </div>
      <div className="hero-foot"><span>⌁ &nbsp; Scroll Down</span></div>
      <div className="hero-index">PRODUCT ENGINEER<br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;× CREATIVE THINKER</div>
    </section>

    <section aria-label="Technologies" className="tech-strip"><div className="tech-list">{technologies.map((tech, index) => <span className="tech-item" key={tech}><b>{["JS", "TS", "⚛", "N", "⬡", "◈"][index]}</b>{tech}</span>)}</div></section>

    <section aria-labelledby="about-title" className="about section-wrap" id="about">
      <div className="section-kicker"><span>01 / THE PERSON</span><span className="kicker-line" /></div>
      <div className="about-layout"><div className="about-art"><div className="about-orbit" /><div className="about-cube"><img alt="Animated glowing cube" src="/images/loader-cube.gif" /></div><p>GOOD THINGS<br />TAKE <i>curiosity.</i></p><span className="about-coordinate">24°51&apos; N / 67°00&apos; E</span></div>
        <div className="about-copy"><p className="eyebrow">A SOFTWARE ENGINEER WITH A SOFT SPOT FOR DETAILS</p><h2 id="about-title">Turning ideas<br />into <span className="serif-word gradient-word">useful things.</span></h2><p className="body-copy">I’m Samir, a software engineer who cares about how things work and how they make people feel. I bring product thinking and craft together to make web experiences that are clear, useful, and a little bit delightful.</p><p className="body-copy">From the first sketch to the final interaction, I love the small decisions that make a good product feel effortless.</p><a className="underlined-link" href="#journey">More about my approach <ArrowUpRight size={15} /></a><div className="about-stats"><div><strong>03<span>+</span></strong><small>YEARS BUILDING</small></div><div><strong>12</strong><small>PROJECTS SHIPPED</small></div><div><strong>∞</strong><small>THINGS TO LEARN</small></div></div></div></div>
    </section>

    <section aria-labelledby="work-title" className="work section-wrap" id="work"><div className="section-kicker"><span>02 / SELECTED WORK</span><span className="kicker-line" /><span>2023 — 2026</span></div><div className="work-heading"><div><p className="eyebrow">A FEW THINGS OUT IN THE WORLD</p><h2 id="work-title">Made with <span className="serif-word">intention.</span></h2></div><a className="underlined-link" href="mailto:salmannoor7878@gmail.com">Have a project in mind? <ArrowUpRight size={15} /></a></div>
      <div className="project-list">{projects.map((project) => <article className="project-row" key={project.number}><a aria-label={project.liveUrl ? `Open ${project.name} live demo` : undefined} className={`project-visual ${project.color}`} href={project.liveUrl} rel="noreferrer" target="_blank">{project.preview ? <img alt={`${project.name} project screenshot`} className="project-preview" src={project.preview} /> : <div className="project-window"><div className="window-dots"><i /><i /><i /></div><span className="window-brand">{project.name}</span><div className="window-graphic"><div className="graphic-ring" /><div className="graphic-disc" /><div className="graphic-line" /></div><span className="window-foot">{project.liveUrl ? "LIVE PROJECT" : "WINDOWS DESKTOP APP"}</span></div>}{project.liveUrl && <span className="visual-arrow"><ArrowUpRight size={17} /></span>}</a><div className="project-info"><span className="project-number">{project.number} <span>/ 07</span></span><div><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p><div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>{project.liveUrl && <div className="project-actions"><a className="project-link" href={project.liveUrl} rel="noreferrer" target="_blank">Open project <ArrowUpRight size={14} /></a></div>}</div></div></article>)}</div><a className="all-work-link" href="#contact">More projects coming soon <ArrowRight size={15} /></a>
    </section>

    <section aria-labelledby="skills-title" className="skills section-wrap" id="skills"><div className="section-kicker"><span>03 / THE CRAFT</span><span className="kicker-line" /><span>ALWAYS IN PROGRESS</span></div><div className="skills-layout"><div><p className="eyebrow">TOOLS ARE ONLY THE BEGINNING</p><h2 id="skills-title">A curious<br /><span className="serif-word gradient-word">kind of skillset.</span></h2><p className="body-copy">The best work happens when solid engineering meets empathy, a little play, and a willingness to keep learning.</p><a className="underlined-link" href="#journey">How I keep growing <ArrowUpRight size={15} /></a></div><div className="skill-cloud">{skills.map((skill, index) => <div className={`skill-chip ${index === 1 || index === 4 ? "skill-featured" : ""}`} key={skill}><span className="skill-mark">{["TS", "◉", "⌘", "▦", "◌", "Aa", "▤", "↗"][index]}</span>{skill}<ArrowUpRight className="skill-arrow" size={13} /></div>)}</div></div></section>

    <section aria-labelledby="journey-title" className="journey section-wrap" id="journey"><div className="section-kicker"><span>04 / THE LONG GAME</span><span className="kicker-line" /><span>STILL BECOMING</span></div><div className="journey-layout"><div><p className="eyebrow">A WORK IN PROGRESS (IN A GOOD WAY)</p><h2 id="journey-title">Keep making.<br /><span className="serif-word">Keep wondering.</span></h2><p className="body-copy">My path has been less about ticking boxes and more about following interesting questions wherever they lead.</p></div><div className="timeline"><article><span className="timeline-year">2023</span><i /><div><h3>Found my footing</h3><p>Learned the fundamentals, shipped my first things, and got hooked on the craft.</p></div></article><article><span className="timeline-year">2024</span><i /><div><h3>Built with others</h3><p>Moved from tutorials to real products, teams, trade-offs, and thoughtful collaboration.</p></div></article><article><span className="timeline-year">2026 →</span><i /><div><h3>Following the feeling</h3><p>Exploring creative coding, richer interactions, and what makes software feel human.</p></div></article></div></div></section>

    <section aria-labelledby="contact-title" className="contact section-wrap" id="contact"><div className="contact-glow" /><div className="section-kicker"><span>05 / YOUR TURN</span><span className="kicker-line" /><span>OPEN TO GOOD IDEAS</span></div><div className="contact-layout"><div><p className="eyebrow">HAVE SOMETHING GOOD IN MIND?</p><h2 id="contact-title">Let’s make<br /><span className="serif-word gradient-word">it matter.</span></h2><a className="button button-primary contact-button" href="mailto:salmannoor7878@gmail.com">Say hello <ArrowUpRight size={16} /></a></div><div className="contact-side"><p>I’d love to hear about the thing you can’t stop thinking about. Tell me what you’re making, where you’re stuck, or just say hi.</p><a className="email-link" href="mailto:salmannoor7878@gmail.com"><Mail size={16} /> salmannoor7878@gmail.com <ArrowUpRight size={15} /></a><div className="social-links"><a href="https://github.com/MuhammadSalman-abc/" rel="noreferrer" target="_blank"><GitBranch size={16} /> GitHub <ArrowUpRight size={13} /></a><a href="https://linkedin.com" rel="noreferrer" target="_blank"><BriefcaseBusiness size={16} /> LinkedIn <ArrowUpRight size={13} /></a></div></div></div><div className="contact-orbit" aria-hidden="true"><span>↗</span></div></section>

    <footer className="site-footer"><a className="wordmark" href="#top"><span className="wordmark-mark">S</span><span>SALMAN<span className="wordmark-light"> PORTFOLIO</span></span></a><p>Made with care. <span>© 2026</span></p><a href="#top">BACK TO THE TOP ↑</a></footer>
  </main>
);

export default HomePage;
