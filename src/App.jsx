import React from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Download,
  Code2, Database, BrainCircuit, Globe, Layers, ExternalLink, Menu, X,
  FileText, GraduationCap, Award, BriefcaseBusiness, Terminal
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "ShopSphere",
    type: "FRONTEND DEVELOPMENT",
    description: "A responsive e-commerce web application built with React.js. It uses a component-based structure for product listings, product details, search, category sections and cart-related user flows.",
    stack: ["React.js", "JavaScript", "HTML5", "CSS3"],
    link: "https://github.com/yash70376/shopsphere",
    label: "View on GitHub",
    tone: "violet",
    visual: "SHOPSPHERE",
    sub: "E-COMMERCE WEB APPLICATION"
  },
  {
    number: "02",
    name: "QR Code Generator",
    type: "WEB DEVELOPMENT",
    description: "A responsive web application that generates QR codes from user-provided text and URLs. It includes input handling and a simple interface for creating QR codes.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    link: "https://github.com/yash70376/qr-code-generator",
    label: "View on GitHub",
    tone: "orange",
    visual: "QR GENERATOR",
    sub: "TEXT & URL → QR CODE"
  },
  {
    number: "03",
    name: "OpenCart E-commerce Website Testing",
    type: "MANUAL SOFTWARE TESTING",
    description: "A manual testing project involving the preparation of 50+ test cases and test scenarios for an e-commerce website. Testing activities included functional, regression, smoke, sanity and retesting, along with defect reporting using severity and priority levels.",
    stack: ["Manual Testing", "Test Cases", "Functional Testing", "Regression Testing", "Defect Reporting"],
    link: null,
    label: "Testing project",
    tone: "blue",
    visual: "OPENCART TESTING",
    sub: "TEST CASES · DEFECT REPORTING"
  },
  {
    number: "04",
    name: "Adaptive Solar Tracking & Smart Energy Management System for EVs",
    type: "INTERNET OF THINGS (IoT)",
    description: "An IoT-based project focused on solar energy utilization and battery performance monitoring for electric vehicles. LDR sensors detect light intensity, an Arduino-based controller processes the sensor readings, and a servo motor adjusts the panel direction toward stronger sunlight to improve solar energy capture. The control logic is developed using Embedded C.",
    stack: ["IoT", "Arduino", "LDR Sensors", "Servo Motor", "Embedded C"],
    link: null,
    label: "Research publication",
    tone: "green",
    visual: "SOLAR TRACKING",
    sub: "IoT · ARDUINO · SMART ENERGY"
  }
];

const skills = [
  { title: "Frontend", icon: Code2, items: ["HTML5", "CSS3", "JavaScript", "React"] },
  { title: "Programming & Linux", icon: Terminal, items: ["Python", "C", "Basic Linux Commands"] },
  { title: "Database & APIs", icon: Database, items: ["MySQL", "SQL", "Basic JOINs", "REST APIs", "HTTP", "JSON"] },
  { title: "Tools", icon: Layers, items: ["Git", "GitHub", "VS Code", "Postman", "Jira", "Excel", "Google Chrome"] },
  { title: "Software Testing", icon: BrainCircuit, items: ["Functional", "Regression", "Smoke", "Sanity", "Retesting", "Test Case Design", "Defect Reporting"] }
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Education", "#education"], ["Contact", "#contact"]];
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">Y</span><span>YASH<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> OPEN TO OPPORTUNITIES <span className="eyebrow-line"/></div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Yash<br/><span>Chaudhary.</span></h1>
            <h2>Computer Science Graduate <i>·</i> Aspiring Software Developer</h2>
            <p className="hero-intro">I enjoy building practical web experiences, exploring software technologies and solving problems through code. I'm currently focused on growing as a developer and contributing to meaningful projects.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-quiet" href="/resume.pdf" target="_blank" rel="noreferrer"><Download size={16}/> Download resume</a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/yash70376" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a>
              <a href="https://www.linkedin.com/in/yash-chaudhary70376/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a>
              <span><MapPin size={16}/> Moradabad, India</span>
            </div>
          </div>
          <div className="hero-art">
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="hero-card">
              <div className="card-top"><span>PROFILE / 2026</span><span className="card-live">AVAILABLE</span></div>
              <div className="monogram">Y<span>.</span></div>
              <div className="hero-card-name">Yash Chaudhary</div>
              <div className="hero-card-role">SOFTWARE DEVELOPMENT</div>
              <div className="card-divider"/>
              <div className="code-lines"><span><b>01</b> const focus = <em>"build"</em>;</span><span><b>02</b> const learn = <em>"everyday"</em>;</span><span><b>03</b> let growth = <em>true</em>;</span></div>
              <div className="card-bottom"><span>CS GRADUATE</span><span>INDIA · IN</span></div>
            </div>
            <div className="float-chip chip-top"><Code2 size={16}/> Frontend</div>
            <div className="float-chip chip-bottom"><BrainCircuit size={16}/> Curious mind</div>
            <span className="art-cross cross-one">+</span><span className="art-cross cross-two">+</span>
          </div>
          <a href="#about" className="scroll-cue"><span/> SCROLL TO EXPLORE <ArrowDown size={14}/></a>
        </section>

        <section className="about section-wrap section-pad" id="about">
          <div className="section-label">01 / ABOUT ME</div>
          <div className="about-grid">
            <div><h3>Curious by nature.<br/><span>Developer by choice.</span></h3></div>
            <div className="about-text">
              <p className="lead">I'm a Computer Science graduate with a foundation in web development, programming and software testing.</p>
              <p>I've worked on projects ranging from React-based e-commerce interfaces and a QR code generator to an IoT-based solar tracking system for electric vehicles. I like understanding how things work, learning new tools and turning ideas into useful applications.</p>
              <div className="about-facts">
                <div><strong>2026</strong><span>B.Tech graduate</span></div>
                <div><strong>5+</strong><span>Project areas explored</span></div>
                <div><strong>Always</strong><span>Learning mindset</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section-wrap section-pad" id="skills">
          <div className="section-heading"><div><div className="section-label">02 / TOOLKIT</div><h3>Skills & technologies</h3></div><p>A growing toolkit for building, testing<br/>and understanding software.</p></div>
          <div className="skill-grid">
            {skills.map(({title, icon: Icon, items}, i) => <article className="skill-card" key={title}><div className="skill-card-top"><span className="skill-icon"><Icon size={19}/></span><span className="skill-index">0{i+1}</span></div><h4>{title}</h4><div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div></article>)}
          </div>
        </section>

        <section className="projects section-wrap section-pad" id="projects">
          <div className="section-heading"><div><div className="section-label">03 / SELECTED WORK</div><h3>Projects in focus<span className="accent">.</span></h3></div><p>A selection of projects that reflect<br/>what I've been learning and building.</p></div>
          <div className="project-list">
            {projects.map(project => <article className="project-row" key={project.number}>
              <div className={`project-visual ${project.tone}`}><div className="visual-top"><span>PROJECT / {project.number}</span><span>↗</span></div><div className="visual-center"><div className="visual-symbol">{project.number === "01" ? "S" : project.number === "02" ? "▦" : project.number === "03" ? "✓" : "☼"}</div><strong>{project.visual}</strong><small>{project.sub}</small></div><div className="visual-bottom"><span>Y.C / PORTFOLIO</span><span>2026</span></div></div>
              <div className="project-info"><div className="project-type">{project.type}</div><div className="project-title-line"><h4>{project.name}</h4><span>{project.number}</span></div><p>{project.description}</p><div className="project-stack">{project.stack.map(s => <span key={s}>{s}</span>)}</div>{project.link ? <a className="text-link" href={project.link} target="_blank" rel="noreferrer">{project.label} <ArrowUpRight size={16}/></a> : <span className="text-link project-publication">{project.label}</span>}</div>
            </article>)}
          </div>
          <div className="project-note"><span>NOTE</span> Some projects are learning and practice projects. Explore their source code for implementation details.</div>
        </section>

        <section className="education section-wrap section-pad" id="education">
          <div className="section-label">04 / THE FOUNDATION</div>
          <h3>Education & credentials</h3>
          <div className="timeline">
            <div className="timeline-item"><div className="timeline-icon"><GraduationCap size={19}/></div><div className="timeline-content"><span className="timeline-date">SEPT 2023 — JUNE 2026</span><h4>Bachelor of Technology · Computer Science</h4><p>Moradabad Institute of Technology</p></div><span className="timeline-kind">EDUCATION</span></div>
            <div className="timeline-item"><div className="timeline-icon"><GraduationCap size={19}/></div><div className="timeline-content"><span className="timeline-date">AUG 2020 — JULY 2023</span><h4>Diploma · Electrical Engineering</h4><p>IFTM University</p></div><span className="timeline-kind">EDUCATION</span></div>
            <div className="timeline-item"><div className="timeline-icon"><Award size={19}/></div><div className="timeline-content"><span className="timeline-date">CERTIFICATION</span><h4>PCAP – Programming Essentials in Python</h4><p>Cisco Networking Academy · OpenEDG Python Institute</p></div><span className="timeline-kind">CERTIFICATE</span></div>
            <div className="timeline-item"><div className="timeline-icon"><Award size={19}/></div><div className="timeline-content"><span className="timeline-date">CERTIFICATION</span><h4>Python Programming</h4><p>GUVI</p></div><span className="timeline-kind">CERTIFICATE</span></div>
            <div className="timeline-item"><div className="timeline-icon"><FileText size={19}/></div><div className="timeline-content"><span className="timeline-date">RESEARCH PUBLICATION</span><h4>Adaptive Solar Tracking & Smart Energy Management System for EVs</h4><p>Published in International Journal of Scientific Research in Engineering & Management (IJSREM)</p></div><span className="timeline-kind">RESEARCH</span></div>
          </div>
        </section>

        <section className="contact section-wrap section-pad" id="contact">
          <div className="contact-panel">
            <div className="section-label">05 / GET IN TOUCH</div>
            <h3>Have a role or<br/>project in mind<span className="accent">?</span></h3>
            <p>I'm open to entry-level opportunities in software development and related technology roles. Let's connect.</p>
            <a className="button button-primary" href="mailto:Yashchaudhary70376@gmail.com">Say hello <ArrowUpRight size={17}/></a>
            <div className="contact-links">
              <a href="tel:+917037647468"><span>☎</span> +91-7037647468</a>
              <a href="mailto:Yashchaudhary70376@gmail.com"><Mail size={18}/> Yashchaudhary70376@gmail.com</a>
              <a href="https://github.com/yash70376" target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ExternalLink size={13}/></a>
              <a href="https://www.linkedin.com/in/yash-chaudhary70376/" target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn <ExternalLink size={13}/></a>
              <span><MapPin size={18}/> Moradabad, India</span>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">Y</span><span>YASH<span className="brand-dot">.</span></span></a><span>Designed & built with care.</span><span>© 2026 Yash Chaudhary</span></footer>
    </div>
  );
}

export default App;