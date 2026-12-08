"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Award, BriefcaseBusiness,
  Code2, Cpu, ExternalLink, Github, GraduationCap, Mail, Menu, Monitor,
  Palette, ShieldCheck, Trophy, X, Zap,
} from "lucide-react";

const EMAIL = "waqarbushra010@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/bushra-waqar-a86259421/";
// Replace this dashboard URL with your public GitHub profile before publishing.
const GITHUB = "https://github.com/dashboard";

const navItems = [
  ["About", "about"], ["Expertise", "expertise"], ["Projects", "projects"],
  ["Achievements", "achievements"], ["Education", "education"], ["Contact", "contact"],
];

const projects = [
  {
    number: "01", category: "EMBEDDED SYSTEMS", title: "Arduino Engineering Builds",
    description: "Hands-on exploration of microcontrollers, electronics and practical prototyping.",
    problem: "Turn an idea into a working physical prototype and understand how its parts interact.",
    architecture: "Arduino · Sensors · Electronic components",
    outcome: "Project-specific details, photos and test results will be added as each build is documented.",
    status: "BUILDING / DOCUMENTING", icon: Cpu,
  },
  {
    number: "02", category: "PROGRAMMING", title: "Python Experiments",
    description: "A growing collection of programming practice focused on problem-solving and useful tools.",
    problem: "Explore how code can break a larger task into smaller, repeatable steps.",
    architecture: "Python · Programming fundamentals",
    outcome: "Individual repositories and working demos will be linked when published.",
    status: "PORTFOLIO IN PROGRESS", icon: Code2,
  },
  {
    number: "03", category: "DIGITAL OPERATIONS", title: "Sufi Tech Store",
    description: "Virtual Assistant and Sales Intern experience supporting day-to-day digital business operations.",
    problem: "Support business workflows and communicate product information clearly.",
    architecture: "Sales support · Excel · SEO copywriting · Graphic design",
    outcome: "A practical view of digital operations, coordination and customer-facing work. No unverified performance figures are claimed.",
    status: "PROFESSIONAL EXPERIENCE", icon: BriefcaseBusiness,
  },
  {
    number: "04", category: "DATA & PRODUCTIVITY", title: "Excel Workflows",
    description: "Using spreadsheets to organize information and support clear, structured work.",
    problem: "Make information easier to organize, review and communicate.",
    architecture: "Microsoft Excel · Spreadsheet workflows",
    outcome: "Specific workbook examples can be added after removing any confidential business information.",
    status: "SELECTED SKILL AREA", icon: Monitor,
  },
  {
    number: "05", category: "VISUAL COMMUNICATION", title: "Design & SEO Content",
    description: "Combining visual design and search-aware writing for digital communication.",
    problem: "Present information in a way that is clear, useful and visually consistent.",
    architecture: "Graphic design · SEO copywriting",
    outcome: "Selected, permission-cleared design samples and writing samples can be added here.",
    status: "SELECTED SKILL AREA", icon: Palette,
  },
  {
    number: "06", category: "DISCIPLINE & LEADERSHIP", title: "Competitive Martial Arts",
    description: "A long-term commitment to training, competition, resilience and teamwork.",
    problem: "Build consistency and composure through structured training and competition.",
    architecture: "BJJ · Ju-Jitsu · Team training · Competition",
    outcome: "Gold at Azadi Martial Arts Festival 2024 and multiple bronze medals at national ju-jitsu championships.",
    status: "COMPETITIVE ACHIEVEMENTS", icon: Trophy,
  },
];

const skills = [
  { title: "Engineering & Technology", icon: Cpu, items: ["Arduino", "Electronics fundamentals", "Prototyping", "Python"] },
  { title: "Digital Operations", icon: BriefcaseBusiness, items: ["Virtual assistance", "Sales support", "Microsoft Excel", "SEO copywriting"] },
  { title: "Creative & Communication", icon: Palette, items: ["Graphic design", "Visual communication", "Content organization", "Team collaboration"] },
];

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >{children}</motion.div>
  );
}

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return (
    <div className="section-heading">
      <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
      {note && <p>{note}</p>}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Bushra Waqar home"><span className="brand-mark">BW</span><span>BUSHRA WAQAR<span className="brand-dot">.</span></span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#contact">LET&apos;S CONNECT <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>
      <AnimatePresence>
        {menuOpen && <motion.nav className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} aria-label="Mobile navigation">
          {navItems.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={15}/></a>)}
        </motion.nav>}
      </AnimatePresence>

      <section className="hero section-wrap" id="home">
        <div className="hero-gridline" aria-hidden="true" />
        <div className="hero-copy">
          <Reveal><div className="availability"><span className="status-pulse"/> KARACHI, PAKISTAN <span className="availability-divider"/> ENGINEERING · TECHNOLOGY · INNOVATION</div></Reveal>
          <motion.p className="hero-kicker" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>ASPIRING ENGINEER <span> / </span> COMPETITIVE MARTIAL ARTIST</motion.p>
          <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.18 }}>
            Building ideas.<br/><em>Engineering</em><br/>possibilities<span className="hero-period">.</span>
          </motion.h1>
          <Reveal delay={0.25}><p className="hero-intro">I&apos;m <strong>Bushra Waqar</strong> — an aspiring engineering student exploring technology, building practical skills and learning through every challenge.</p></Reveal>
          <Reveal delay={0.35}><div className="hero-actions"><a className="button button-primary" href="#projects">VIEW CASE STUDIES <ArrowUpRight size={16}/></a><a className="button button-ghost" href="#contact">GET IN TOUCH <ArrowUpRight size={16}/></a></div></Reveal>
          <Reveal delay={0.45}><div className="hero-tech"><span>EXPLORING</span><b>PYTHON</b><i/><b>ARDUINO</b><i/><b>ELECTRONICS</b><i/><b>J U - J I T S U</b></div></Reveal>
        </div>
        <Reveal className="hero-visual-wrap" delay={0.2}>
          <div className="hero-visual">
            <Image src="/dojo-hero.png" alt="Martial artist in a white gi standing in a dramatic, purple-lit dojo" fill priority sizes="(max-width: 900px) 100vw, 50vw" className="hero-image" />
            <div className="hero-image-shade"/>
            <div className="visual-topline"><span>01 / THE MINDSET</span><span>DISCIPLINE × CURIOSITY</span></div>
            <div className="visual-caption"><span className="caption-mark">BW</span><div><b>Built through practice.</b><small>Curiosity in the lab. Discipline on the mat.</small></div></div>
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          </div>
          <div className="visual-index">FIG. 001 <span>PERSONAL PROFILE</span></div>
        </Reveal>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="intro-strip"><div className="section-wrap strip-inner"><span>01 — A LITTLE ABOUT ME</span><p>Curious by nature. <em>Driven by discipline.</em> Focused on what&apos;s possible.</p><span>KHI / PK</span></div></section>

      <section className="section-wrap content-section about-section" id="about">
        <SectionHeading eyebrow="02 / ABOUT" title="A little context." note="The person behind the projects, the practice and the ambition." />
        <div className="about-grid"><Reveal className="about-aside"><div className="about-monogram">B<span>W</span></div><div className="aside-label">ENGINEERING MINDSET<br/>ATHLETE DISCIPLINE</div><div className="aside-coordinate">24.8607° N / 67.0011° E</div></Reveal>
          <Reveal className="about-copy" delay={0.12}><p className="lead-copy">I&apos;m Bushra — a student, technology enthusiast and competitive martial artist from Karachi.</p><p>I completed my intermediate education at <strong>Usman Public Higher Secondary School</strong> and am preparing for undergraduate engineering entrance exams. I enjoy exploring how technology works, learning by building and connecting ideas to practical applications.</p><p>Alongside my studies, I have worked as a <strong>Virtual Assistant and Sales Intern at Sufi Tech Store</strong>, applying skills in Python, Excel, SEO copywriting and graphic design. Outside the digital workspace, martial arts has taught me consistency, resilience and how to keep improving.</p><div className="about-facts"><div><span>BASED IN</span><b>Karachi, Pakistan</b></div><div><span>CURRENT FOCUS</span><b>Engineering & technology</b></div><div><span>BEYOND THE SCREEN</span><b>BJJ & Ju-Jitsu</b></div></div></Reveal>
        </div>
      </section>

      <section className="content-section expertise-section" id="expertise"><div className="section-wrap"><SectionHeading eyebrow="03 / EXPERTISE" title="Three connected worlds." note="A broad background, organized around the ways I learn, contribute and create."/><div className="expertise-grid">{skills.map((group, index) => { const Icon = group.icon; return <Reveal key={group.title} delay={index * 0.1}><article className="expertise-card"><div className="expertise-top"><span>0{index + 1} / PILLAR</span><Icon size={21}/></div><h3>{group.title}</h3><p>{index === 0 ? "Exploring the relationship between software, circuits and real-world systems." : index === 1 ? "Supporting organized workflows and clear, reliable digital operations." : "Making information easier to understand through thoughtful design and writing."}</p><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article></Reveal>})}</div></div></section>

      <section className="section-wrap content-section projects-section" id="projects"><SectionHeading eyebrow="04 / SELECTED WORK" title="Learning by doing." note="A growing portfolio of technical exploration, practical experience and personal discipline. Each case study follows Problem → Architecture → Outcome."/><div className="project-list">{projects.map((project, index) => { const Icon = project.icon; return <Reveal key={project.number} delay={index % 2 * 0.08}><article className="project-row"><div className="project-number">{project.number}</div><div className="project-main"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><span className="project-status"><span/> {project.status}</span></div><div className="project-icon"><Icon size={25} strokeWidth={1.4}/></div><button className="project-open" onClick={() => setActiveProject(index)} aria-label={`Read ${project.title} case study`}><ArrowUpRight size={20}/></button></article></Reveal>})}</div><p className="project-footnote">Project details are intentionally transparent: specific prototype names, source-code links, images and measured outcomes will be added as they are documented and published.</p></section>

      <section className="achievements-section" id="achievements"><div className="section-wrap content-section"><SectionHeading eyebrow="05 / BEYOND THE BUILD" title="Discipline is a practice." note="Competitive martial arts is an important part of my story — shaping the patience and persistence I bring to learning."/><div className="achievement-grid"><Reveal><div className="achievement-feature"><div className="achievement-icon"><Trophy size={25}/></div><span className="achievement-label">AZADI MARTIAL ARTS FESTIVAL · 2024</span><strong>Gold<br/><em>Medalist.</em></strong><p>A first-place achievement that represents consistent training, preparation and commitment.</p><span className="achievement-number">01 / GOLD</span></div></Reveal><Reveal delay={0.12}><div className="achievement-secondary"><div className="achievement-icon"><Award size={24}/></div><span className="achievement-label">NATIONAL JU-JITSU CHAMPIONSHIPS</span><strong>Multiple<br/>Bronze Medals.</strong><p>National-level competition experience through dedication to the sport and team training.</p><span className="achievement-number">02 / NATIONAL</span></div></Reveal><Reveal delay={0.2}><div className="achievement-secondary achievement-note"><div className="achievement-icon"><ShieldCheck size={24}/></div><span className="achievement-label">LESSONS THAT TRAVEL</span><strong>Focus.<br/>Resilience.<br/>Teamwork.</strong><p>Values developed on the mat and carried into study, projects and collaboration.</p><span className="achievement-number">03 / MINDSET</span></div></Reveal></div></div></section>

      <section className="section-wrap content-section education-section" id="education"><SectionHeading eyebrow="06 / EDUCATION & DIRECTION" title="Building the foundation." note="A continuing journey toward undergraduate engineering and the systems that shape tomorrow."/><div className="education-card"><div className="education-icon"><GraduationCap size={25}/></div><div className="education-detail"><span className="project-category">ACADEMIC BACKGROUND</span><h3>Usman Public Higher Secondary School</h3><p>Intermediate education completed. Currently preparing for undergraduate engineering entrance examinations.</p></div><div className="education-focus"><span>CURRENT INTERESTS</span><b>Software & computing</b><b>Electronics & embedded systems</b><b>Emerging technologies</b></div></div></section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><Reveal><span className="eyebrow">07 / CONTACT</span><h2>Have an idea?<br/><em>Let's connect.</em></h2><p>I'm interested in learning opportunities, engineering communities, meaningful collaborations and conversations about technology.</p><a className="button button-primary contact-button" href={`mailto:${EMAIL}?subject=Hello%20Bushra`}>START A CONVERSATION <ArrowUpRight size={17}/></a></Reveal><Reveal className="contact-details" delay={0.15}><div className="contact-line"><span><Mail size={16}/> EMAIL</span><a href={`mailto:${EMAIL}`}>{EMAIL}<ArrowUpRight size={14}/></a></div><div className="contact-line"><span><ExternalLink size={16}/> LINKEDIN</span><a href={LINKEDIN} target="_blank" rel="noreferrer">Connect professionally<ArrowUpRight size={14}/></a></div><div className="contact-line"><span><Github size={16}/> GITHUB</span><a href={GITHUB} target="_blank" rel="noreferrer">GitHub dashboard — replace with public profile<ArrowUpRight size={14}/></a></div><div className="contact-location"><Zap size={15}/> OPEN TO LEARNING, BUILDING & COLLABORATING</div></Reveal></div></section>

      <footer className="site-footer"><div className="section-wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">BW</span><span>BUSHRA WAQAR<span className="brand-dot">.</span></span></a><span>DESIGNED WITH INTENTION · BUILT TO KEEP GROWING</span><a href="#home">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} BUSHRA WAQAR</small></div></footer>

      <AnimatePresence>{activeProject !== null && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveProject(null)} role="presentation"><motion.div className="project-modal" initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close case study"><X/></button><span className="eyebrow">CASE STUDY / {projects[activeProject].number}</span><h2 id="modal-title">{projects[activeProject].title}</h2><p className="modal-description">{projects[activeProject].description}</p><div className="case-study-block"><span>01 / PROBLEM</span><p>{projects[activeProject].problem}</p></div><div className="case-study-block"><span>02 / ARCHITECTURE & STACK</span><p>{projects[activeProject].architecture}</p></div><div className="case-study-block"><span>03 / OUTCOME & IMPACT</span><p>{projects[activeProject].outcome}</p></div><div className="modal-status">{projects[activeProject].status}</div></motion.div></motion.div>}</AnimatePresence>
    </main>
  );
}
