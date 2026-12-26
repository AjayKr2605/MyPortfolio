import { ArrowDown, ArrowUpRight, Github, Linkedin, Code2, Layers3, BrainCircuit, Menu, X, ExternalLink, Sparkles } from "lucide-react";
import { useState } from "react";
import { profile } from "./data/profile.js";
import Chatbot from "./components/Chatbot.jsx";
import Contact from "./components/Contact.jsx";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Contact", "#contact"]];
  return (
    <div className="app-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="navbar">
        <a href="#home" className="brand">AK<span>.</span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="availability"><span className="online-dot" /> OPEN TO OPPORTUNITIES</div>
            <p className="eyebrow">HELLO, I'M</p>
            <h1>Ajay Kumar<span className="name-dot">.</span></h1>
            <h2 className="hero-role">I build for the <span className="gradient-text">web</span><br />and explore <span className="gradient-text">AI.</span></h2>
            <p className="hero-description">MERN Stack Developer focused on creating responsive, useful web experiences — and learning how AI can make them smarter.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="#contact">Get in touch</a>
            </div>
            <div className="social-links">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <span className="social-location">Alwar, India</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative developer illustration">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="code-window">
              <div className="window-top"><div><i /><i /><i /></div><span>developer.js</span><span>•••</span></div>
              <div className="code-lines">
                <p><span className="line-no">01</span><span className="code-purple">const</span> developer = {"{"}</p>
                <p><span className="line-no">02</span>&nbsp; name: <span className="code-green">'Ajay Kumar'</span>,</p>
                <p><span className="line-no">03</span>&nbsp; role: <span className="code-green">'MERN Developer'</span>,</p>
                <p><span className="line-no">04</span>&nbsp; passion: [</p>
                <p><span className="line-no">05</span>&nbsp;&nbsp; <span className="code-green">'Full Stack'</span>,</p>
                <p><span className="line-no">06</span>&nbsp;&nbsp; <span className="code-green">'Artificial Intelligence'</span></p>
                <p><span className="line-no">07</span>&nbsp; ],</p>
                <p><span className="line-no">08</span>&nbsp; learning: <span className="code-purple">true</span></p>
                <p><span className="line-no">09</span>{"}"};</p>
                <p className="code-comment"><span className="line-no">10</span>// always building something ✦</p>
              </div>
            </div>
            <div className="float-card float-card-top"><Code2 size={17} /><span>Full Stack</span></div>
            <div className="float-card float-card-bottom"><BrainCircuit size={18} /><span>AI Explorer</span></div>
            <div className="hero-glow" />
          </div>
          <a href="#about" className="scroll-cue"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section about-section" id="about">
          <div className="section-kicker">01 / ABOUT ME</div>
          <div className="about-grid">
            <h2>Curious mind.<br /><span className="gradient-text">Builder's mindset.</span></h2>
            <div className="about-copy">
              <p>I'm Ajay, a Computer Science postgraduate and MERN Stack Developer from Alwar, Rajasthan. I enjoy turning ideas into responsive web applications with clean, maintainable code.</p>
              <p>I've built projects including a ride-booking application and a learning management system. I'm also exploring AI integration and agent-based applications to expand what I can build.</p>
              <div className="about-facts"><div><strong>MCA</strong><span>Computer Science</span></div><div><strong>MERN</strong><span>Full-stack focus</span></div><div><strong>AI</strong><span>Learning & building</span></div></div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-kicker">02 / TOOLKIT</div>
          <div className="section-heading"><h2>Tools I work <span className="gradient-text">with.</span></h2><p className="section-copy">Technologies I've used in projects and areas I'm actively exploring.</p></div>
          <div className="skill-grid">
            <article className="skill-card"><div className="skill-icon"><Code2 /></div><h3>Frontend</h3><p>Building clean, responsive interfaces.</p><div className="tag-list">{["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Redux"].map(x => <span key={x}>{x}</span>)}</div></article>
            <article className="skill-card"><div className="skill-icon"><Layers3 /></div><h3>Backend & Data</h3><p>Creating APIs and connecting data.</p><div className="tag-list">{["Node.js", "Express.js", "MongoDB", "Mongoose", "REST APIs", "JWT"].map(x => <span key={x}>{x}</span>)}</div></article>
            <article className="skill-card"><div className="skill-icon"><BrainCircuit /></div><h3>AI Exploration</h3><p>Growing my knowledge of intelligent applications.</p><div className="tag-list">{["LLM API integration", "Prompt design", "AI agents — learning"].map(x => <span key={x}>{x}</span>)}</div><small className="learning-note"><Sparkles size={13} /> Currently exploring</small></article>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-kicker">03 / SELECTED WORK</div>
          <div className="section-heading"><h2>Things I've <span className="gradient-text">built.</span></h2><p className="section-copy">A few projects where I've put my skills into practice.</p></div>
          <div className="project-grid">
            {profile.projects.map((project, index) => <article className="project-card" key={project.name}>
              <div className={`project-visual visual-${index + 1}`}><span className="project-index">{project.number}</span><div className="visual-symbol">{index === 0 ? "↗" : index === 1 ? "▤" : "✳"}</div><span className="visual-label">{project.type}</span></div>
              <div className="project-info"><div className="project-title-row"><div><h3>{project.name}</h3><span>{project.type}</span></div><a className="round-link" href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}><ExternalLink size={17} /></a></div>
                <p>{project.description}</p><div className="tag-list">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
              </div>
            </article>)}
          </div>
        </section>

        <section className="cta-band"><div><span className="section-kicker">WHAT'S NEXT?</span><h2>Let's build something<br /><span className="gradient-text">meaningful.</span></h2></div><a className="button button-primary" href="#contact">Start a conversation <ArrowUpRight size={17} /></a></section>
        <Contact />
      </main>

      <footer className="footer"><a href="#home" className="brand">AK<span>.</span></a><p>Designed & built by Ajay Kumar · 2026</p><a href="#home" className="back-top">Back to top ↑</a></footer>
      <Chatbot />
    </div>
  );
}

export default App;
