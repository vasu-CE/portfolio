import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Menu,
  X,
} from "lucide-react";
import "./App.css";
import Profile from "@/assets/Profile4.png";
import getConnect from "@/assets/getConnect.png";
import instagramPreview from "@/assets/Insta_clone_short.mp4";
import resume from "@/assets/Resume.pdf";

const navigation = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const projects = [
  {
    name: "Get Connect",
    kind: "Social platform",
    description:
      "A social platform for finding people through shared interests, with real-time chat, friend connections, and AI-powered conversations.",
    image: getConnect,
    imageAlt: "Get Connect social networking app preview",
    technologies: ["React", "Express.js", "ShadCN", "MongoDB"],
    source: "https://github.com/vasu-CE/GetConnect",
    live: "https://getconnect.onrender.com/",
  },
  {
    name: "Instagram Clone",
    kind: "Full-stack application",
    description:
      "A full-stack social app for sharing photos, following people, and chatting in real time.",
    video: instagramPreview,
    technologies: ["React", "Express.js", "MongoDB", "Socket.io"],
    source: "https://github.com/vasu-CE/instagram",
  },
];

const skillGroups = [
  {
    label: "Languages",
    skills: ["JavaScript", "Java", "C++", "C"],
  },
  {
    label: "Frameworks",
    skills: ["React", "Node.js", "Express.js", "Vite"],
  },
  {
    label: "Tools",
    skills: ["MongoDB", "Tailwind CSS", "Shadcn", "GSAP"],
  },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a
          className="wordmark"
          href="#home"
          onClick={() => setMenuOpen(false)}
          aria-label="Vasu Kamani, home"
        >
          <span className="wordmark-symbol" aria-hidden="true">v.</span>
          <span>Vasu Kamani</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav
          className={`site-nav${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a
              href={item.href}
              key={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <section className="hero page-width" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-intro">Computer engineering student · CSPIT</p>
            <h1 id="hero-title">I build useful things for the web.</h1>
            <p className="hero-description">
              I’m Vasu, a full-stack developer interested in thoughtful
              interfaces and the systems behind them.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work
                <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a className="button button-secondary" href={resume} download>
                <Download size={17} aria-hidden="true" />
                Download resume
              </a>
            </div>
          </div>

          <div className="portrait-wrap">
            <div className="portrait-accent" aria-hidden="true" />
            <img
              className="portrait"
              src={Profile}
              alt="Vasu Kamani"
            />
            <p className="portrait-caption">
              <span aria-hidden="true" />
              Building, learning, improving.
            </p>
          </div>
        </section>

        <section className="content-section page-width" id="work">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Selected work</p>
              <h2>Projects</h2>
            </div>
            <p className="section-note">
              A couple of things I’ve built and learned from.
            </p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-row" key={project.name}>
                <div className="project-preview">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                    />
                  ) : (
                    <video
                      src={project.video}
                      aria-label={`${project.name} preview`}
                      controls
                      muted
                      playsInline
                      preload="none"
                    />
                  )}
                </div>

                <div className="project-copy">
                  <p className="project-kind">{project.kind}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <ul className="technology-list" aria-label="Technologies used">
                    {project.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  <div className="project-links">
                    <a href={project.source} target="_blank" rel="noreferrer">
                      <Github size={17} aria-hidden="true" />
                      Source code
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer">
                        Visit project
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section page-width about-section" id="about">
          <div className="section-heading">
            <div>
              <p className="section-kicker">A little about me</p>
              <h2>Curious by nature.</h2>
            </div>
          </div>
          <div className="about-content">
            <p className="about-copy">
              I’m studying computer engineering at CSPIT and enjoy turning
              ideas into useful web applications. I’m especially drawn to
              full-stack work, from shaping an interface to making the systems
              behind it reliable.
            </p>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.label}>
                  <h3>{group.label}</h3>
                  <ul className="technology-list">
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section page-width" id="education">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Where I’ve studied</p>
              <h2>Education</h2>
            </div>
          </div>
          <div className="education-list">
            <article className="education-row">
              <div>
                <h3>Bachelor of Computer Engineering</h3>
                <a
                  href="https://www.charusat.ac.in/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Charusat University
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
              <p className="education-result">9.01 CGPA</p>
              <p className="education-date">2023–2027</p>
            </article>
            <article className="education-row">
              <div>
                <h3>12th Science</h3>
                <p>A Success School</p>
              </div>
              <p className="education-result">98.02 PR</p>
              <p className="education-date">2021–2022</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="footer-inner page-width">
          <div>
            <p className="section-kicker">Have something in mind?</p>
            <h2>Let’s connect.</h2>
            <p className="footer-note">
              Find me on GitHub or LinkedIn, or take a look at my resume.
            </p>
          </div>
          <div className="footer-links">
            <a href="https://github.com/vasu-CE" target="_blank" rel="noreferrer">
              <Github size={18} aria-hidden="true" />
              GitHub
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/vasu-kamani-11a07b277/"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={18} aria-hidden="true" />
              LinkedIn
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={resume} download>
              <Download size={18} aria-hidden="true" />
              Resume
            </a>
          </div>
          <p className="copyright">
            © {new Date().getFullYear()} Vasu Kamani
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
