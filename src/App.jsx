import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import "./App.css";
import Profile from "@/assets/Profile4.png";
import resume from "../resume_vasu.pdf";

const navigation = [
  { label: "Work", href: "#projects", primary: true },
  { label: "Experience", href: "#experience" },
  { label: "Background", href: "#background" },
  { label: "Contact", href: "#contact" },
];

const experience = [
  {
    role: "Backend Developer",
    organization: "Medkart",
    location: "Ahmedabad, India",
    period: "Aug 2026 — Present",
    details: [
      "Building UI-CMS, a Next.js platform that renders application frontends from JSON, with configurable actions, conditions, and ISR/CSR events.",
      "Contributing to Laravel projects including Admin POS, Store POS, and WMS.",
      "Implemented product search with Meilisearch and improved API performance with Redis caching.",
    ],
    tools: ["Next.js", "Laravel", "Meilisearch", "Redis"],
  },
  {
    role: "Backend Developer Intern",
    organization: "CHARUSAT University",
    location: "Remote",
    period: "Apr 2026 — Jul 2026",
    details: [
      "Built a centralized academic project-management system for 1,000–1,200 students and 100+ faculty members.",
      "Automated project allocation and mentor assignment, replacing paper-based workflows.",
      "Generated student IDs by department, semester, and degree; added smart search to group complete student teams.",
    ],
    tools: ["Node.js", "Express.js", "PostgreSQL"],
  },
];

const projects = [
  {
    name: "CodePie",
    type: "Competitive programming platform",
    description:
      "A contest platform for solo and team play, automated scoring, and real-time leaderboards. Used by CHARUSAT for practical exams and contests.",
    highlights: [
      "Stress-tested for 1,000+ concurrent submissions",
      "Supported a 300+ participant Charusat Tech Fest event",
      "Added contest and problem admin tools; scheduled leaderboards to reduce database load",
    ],
    stack: ["PostgreSQL", "Express.js", "React", "Node.js", "Judge0", "Docker"],
    url: "https://github.com/codepie-app",
  },
  {
    name: "ZapLink",
    type: "Secure file sharing",
    description:
      "A file-sharing service for multiple media formats, built around controlled and easy-to-use access.",
    highlights: [
      "QR access with configurable expiry, passwords, and download limits",
      "Encrypted storage and Cloudinary-backed delivery",
      "Real-time previews and drag-and-drop uploads",
    ],
    stack: ["Node.js", "Express.js", "React", "PostgreSQL", "Cloudinary"],
    url: "https://github.com/vasu-CE/ZapLink_backend",
  },
  {
    name: "StoryTeller",
    type: "AI repository insights",
    description:
      "Turns repository history into engineering narratives, milestones, and contributor insights.",
    highlights: [
      "Analyzes 500+ commits per repository",
      "Context-aware chatbot with session persistence",
      "Sync-aware caching and Ollama fallback for reliable inference",
    ],
    stack: ["React", "Node.js", "PostgreSQL", "Prisma", "Groq", "Docker"],
    url: "https://github.com/vasu-CE/StoryTeller_backend",
  },
];

const skillGroups = [
  {
    label: "Languages",
    skills: ["C", "C++", "JavaScript", "TypeScript", "PHP", "SQL"],
  },
  {
    label: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "Prisma", "Socket.IO"],
  },
  {
    label: "Frontend",
    skills: ["React.js", "Next.js", "Tailwind CSS", "HTML"],
  },
  {
    label: "Databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    label: "Tools",
    skills: ["Git", "GitHub", "Docker", "Postman", "Cloudinary"],
  },
];

const recognitions = [
  "1st runner-up, OdooX Amalthea — IIT Gandhinagar",
  "Sprintathon winner — open-source contribution",
  "Top 7 finalist, OdooX NMIT Bangalore Hackathon",
  "1st runner-up, Hacktoberfest — open-source contribution",
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/vasu-CE",
    icon: Github,
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/vasu_kamani/",
    icon: Code2,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vasu-kamani-11a07b277/",
    icon: Linkedin,
  },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a
          className="wordmark"
          href="#home"
          onClick={() => setMenuOpen(false)}
          aria-label="Vasu Kamani, home"
        >
          <span className="wordmark-dot" aria-hidden="true" />
          <span>vasu_kamani</span>
        </a>

        <div className="header-controls">
          <nav
            className={`site-nav${menuOpen ? " is-open" : ""}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <a
                className={item.primary ? "is-primary-link" : undefined}
                href={item.href}
                key={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.primary && (
                  <span className="nav-chevron" aria-hidden="true">
                    ›
                  </span>
                )}
                {item.label}
              </a>
            ))}
            <a
              className="nav-resume"
              href={resume}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              resume
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </nav>

          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() =>
              setTheme((current) => (current === "dark" ? "light" : "dark"))
            }
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function renderSectionHeading(eyebrow, title, note) {
  return (
    <div className="section-heading">
      <div>
        <p className="section-kicker">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <section className="hero page-width" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-intro">
              <span className="hero-name">Vasu Kamani</span>
              <span className="hero-rule" aria-hidden="true" />
              <span>Backend developer · Ahmedabad, India</span>
            </p>
            <h1 id="hero-title">Software that holds up beyond the demo.</h1>
            <p className="hero-description">
              I’m Vasu Kamani. At Medkart, I build product systems and
              configurable platforms. Before that, I helped replace paper
              workflows with tools used across a university.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Selected work
                <ArrowDown size={15} aria-hidden="true" />
              </a>
              <a
                className="button button-secondary"
                href={resume}
                download="Vasu-Kamani-Resume.pdf"
              >
                Resume
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <div className="hero-links" aria-label="Coding and social profiles">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer">
                  <Icon size={14} aria-hidden="true" />
                  <span>{label}</span>
                  <ArrowUpRight
                    className="hero-link-arrow"
                    size={12}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
          <p className="hero-aside">
            <span className="status-dot" aria-hidden="true" />
            <span>
              Currently building UI-CMS at <strong>Medkart</strong>
            </span>
          </p>
        </section>

        <section className="content-section page-width" id="experience">
          {renderSectionHeading("Where I’ve made a difference", "Experience")}
          <div className="experience-list">
            {experience.map((job) => (
              <article className="experience-row" key={job.organization}>
                <div className="experience-meta">
                  <p className="experience-period">{job.period}</p>
                  <p>{job.location}</p>
                </div>
                <div className="experience-detail">
                  <h3>{job.role}</h3>
                  <p className="experience-company">{job.organization}</p>
                  <ul className="detail-list">
                    {job.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                  <ul className="technology-list" aria-label="Tools used">
                    {job.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section page-width" id="projects">
          {renderSectionHeading(
            "Built and put to use",
            "Selected projects",
            "Products shaped around real people, real workflows, and real constraints.",
          )}
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-row" key={project.name}>
                <div className="project-title">
                  <p className="project-kind">{project.type}</p>
                  <h3>{project.name}</h3>
                  <a
                    className="text-link"
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View on GitHub
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
                <div className="project-copy">
                  <p className="project-description">{project.description}</p>
                  <ul className="detail-list project-highlights">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  <ul className="technology-list" aria-label="Technologies used">
                    {project.stack.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="content-section page-width background-section"
          id="background"
        >
          {renderSectionHeading("The foundations", "Background")}

          <div className="background-grid">
            <div className="skills-block">
              <h3 className="subsection-title">Technical skills</h3>
              <div className="skill-groups">
                {skillGroups.map((group) => (
                  <div className="skill-group" key={group.label}>
                    <h4>{group.label}</h4>
                    <ul className="technology-list">
                      {group.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="education-block">
              <h3 className="subsection-title">Education</h3>
              <article className="education-entry">
                <p className="education-date">2023 — 2027 · Anand, Gujarat</p>
                <h4>Charotar University of Science and Technology</h4>
                <p>
                  B.Tech in Computer Engineering
                  <span className="grade">9.10 CGPA</span>
                </p>
                <p className="coursework">
                  Operating Systems, Data Structures, Analysis of Algorithms,
                  Machine Learning, Cloud Computing, Networking, and Databases
                </p>
              </article>

              <div className="leadership-block">
                <h3 className="subsection-title">Leadership</h3>
                <p className="leadership-role">
                  Event Coordinator · CodePie, Cognizance’x 2026
                </p>
                <p>
                  Organized an inter-college event for 100+ teams and 200–300
                  participants from 7+ colleges; led 16 volunteers through
                  end-to-end execution.
                </p>
              </div>

              <div className="recognition-block">
                <h3 className="subsection-title">Recognition</h3>
                <ul className="recognition-list">
                  {recognitions.map((recognition) => (
                    <li key={recognition}>{recognition}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner page-width">
            <div className="contact-copy">
              <p className="section-kicker">Have a good problem to solve?</p>
              <h2>Let’s make something useful.</h2>
              <p className="contact-note">
                I’m open to conversations about backend engineering, product
                work, and building better tools.
              </p>
              <a className="button button-contact" href="mailto:vasukamani.ce@gmail.com">
                <Mail size={16} aria-hidden="true" />
                Email me
              </a>
              <div className="contact-links">
                <a href="https://vasuk.me" target="_blank" rel="noreferrer">
                  vasuk.me
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer">
                    <Icon size={15} aria-hidden="true" />
                    {label}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
            <div className="contact-portrait">
              <img src={Profile} alt="Vasu Kamani" loading="lazy" />
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-inner page-width">
          <a className="wordmark" href="#home">
            <span className="wordmark-dot" aria-hidden="true" />
            <span>vasu_kamani</span>
          </a>
          <p>Ahmedabad, Gujarat, India</p>
          <p>© {new Date().getFullYear()} Vasu Kamani</p>
        </div>
      </footer>
    </>
  );
}

export default App;
