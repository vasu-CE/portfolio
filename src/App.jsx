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
  { label: "Work", href: "#projects" },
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
      "A campus contest platform that takes code from submission to isolated execution, live verdict, and current leaderboard.",
    highlights: [
      "Hosted contests with 500+ participants and handled 6,000+ code runs per hour.",
      "Moved the API from Node.js, Express, and Prisma to Go with chi, pgx, and sqlc.",
      "Ran hidden tests in an isolated Judge0 cluster and streamed verdicts back to students.",
      "Shifted leaderboard work from callback recalculation to scheduled batches, then query-time ranking.",
      "Load-tested the platform at 1,000 submissions per minute.",
    ],
    stack: [
      "Go",
      "chi",
      "pgx",
      "sqlc",
      "PostgreSQL",
      "Judge0",
      "Server-Sent Events",
      "React",
      "Monaco",
      "TypeScript",
      "Docker",
    ],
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

const codePieMetrics = [
  { value: "500+", label: "contest participants" },
  { value: "6,000+", label: "code runs per hour" },
  { value: "1,000", label: "submissions per minute in load tests" },
];

const codePieFlows = [
  {
    name: "Submission",
    context: "when a student submits",
    steps: [
      { type: "client", title: "Code editor", detail: "React · Monaco" },
      { type: "service", title: "Submission API", detail: "Go · chi · 202" },
      { type: "runner", title: "Judge0 cluster", detail: "isolated test run" },
    ],
  },
  {
    name: "Result",
    context: "when judging completes",
    steps: [
      { type: "callback", title: "Verify token", detail: "signed callback" },
      { type: "storage", title: "Save verdict", detail: "pgx · sqlc · PostgreSQL" },
      { type: "client", title: "Live update", detail: "Server-Sent Events" },
    ],
  },
  {
    name: "Standings",
    context: "when the leaderboard loads",
    steps: [
      { type: "client", title: "Request ranks", detail: "paginated standings" },
      { type: "query", title: "Score submissions", detail: "best score · rank()" },
      { type: "client", title: "Show standings", detail: "computed on read" },
    ],
  },
];

const codePieDecisions = [
  {
    version: "v1",
    title: "Recalculate on every callback",
    detail:
      "Each new verdict triggered leaderboard work, so database load rose with contest traffic.",
  },
  {
    version: "v2",
    title: "Fold results in batches",
    detail:
      "Scheduled aggregation reduced callback work, with a short delay before standings updated.",
  },
  {
    version: "v3",
    title: "Derive ranks when requested",
    detail:
      "Store submissions only and calculate scores in one indexed query, avoiding stale rankings.",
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

const profileDetails = [
  { label: "now", value: "Backend Developer at Medkart" },
  { label: "focus", value: "Backend systems, APIs, and product workflows" },
  { label: "study", value: "B.Tech Computer Engineering · CHARUSAT" },
  { label: "based", value: "Ahmedabad, Gujarat, India" },
];

function HeroProfile() {
  return (
    <aside className="hero-profile" aria-label="Profile details">
      <dl>
        {profileDetails.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const [activeHref, setActiveHref] = useState("#projects");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const sections = [
      document.querySelector("#home"),
      ...navigation.map(({ href }) => document.querySelector(href)),
    ].filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const activeSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          )[0];

        if (activeSection) {
          const activeDestination =
            activeSection.target.id === "home"
              ? "#projects"
              : `#${activeSection.target.id}`;
          setActiveHref(activeDestination);
        }
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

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
                className={
                  activeHref === item.href ? "is-active-link" : undefined
                }
                aria-current={
                  activeHref === item.href ? "location" : undefined
                }
                href={item.href}
                key={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {activeHref === item.href && (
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
          <HeroProfile />
        </section>

        <section
          className="content-section page-width project-section"
          id="projects"
        >
          <div className="section-marker" aria-hidden="true">
            <span>01</span>
            <span className="section-marker-rule" />
            <span>~/work</span>
          </div>
          {renderSectionHeading(
            "Built and put to use",
            "Selected work",
            "A contest platform, secure file sharing, and tools for understanding code.",
          )}

          <article className="case-study" id="codepie">
            <div className="case-study-intro">
              <div className="case-study-title">
                <p className="project-kind">
                  A · Personal project · Competitive programming platform
                </p>
                <h3>CodePie</h3>
                <p className="case-study-summary">{projects[0].description}</p>
                <a
                  className="text-link"
                  href={projects[0].url}
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
              <div className="case-study-problem">
                <p className="case-label">The challenge</p>
                <p>
                  Contest traffic arrives in bursts. Submissions need isolated
                  execution and quick verdicts, while standings stay correct as
                  many results land at once.
                </p>
              </div>
            </div>

            <ul className="case-metrics" aria-label="CodePie at a glance">
              {codePieMetrics.map(({ value, label }) => (
                <li key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </li>
              ))}
            </ul>

            <figure className="architecture-figure">
              <figcaption className="architecture-caption">
                <span>Fig. 1 · Submission and ranking flow</span>
                <span>Current architecture</span>
              </figcaption>
              <div className="architecture-flows">
                {codePieFlows.map((flow) => (
                  <div className="flow-lane" key={flow.name}>
                    <div className="flow-lane-heading">
                      <h4>{flow.name}</h4>
                      <p>{flow.context}</p>
                    </div>
                    <ol className="flow-steps">
                      {flow.steps.map((step) => (
                        <li className="flow-step" key={step.title}>
                          <span>{step.type}</span>
                          <strong>{step.title}</strong>
                          <small>{step.detail}</small>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
              <p className="architecture-note">
                Rankings are derived from submissions, using each team’s best
                score per problem.
              </p>
            </figure>

            <div className="case-study-details">
              <div className="case-contributions">
                <h4>What I built</h4>
                <ul>
                  {projects[0].highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
              <div className="case-stack">
                <h4>Stack</h4>
                <ul className="technology-list" aria-label="CodePie technologies">
                  {projects[0].stack.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>
            </div>

            <details className="decision-log" open>
              <summary>
                <span>Decision log · leaderboard</span>
                <span>Three approaches over time</span>
              </summary>
              <div className="decision-versions">
                {codePieDecisions.map((decision) => (
                  <article key={decision.version}>
                    <p>{decision.version}</p>
                    <h5>{decision.title}</h5>
                    <p>{decision.detail}</p>
                  </article>
                ))}
              </div>
            </details>
          </article>

          <div className="other-projects">
            <h3 className="subsection-title">More projects</h3>
            <div className="project-list">
              {projects.slice(1).map((project) => (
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
                    <p className="project-description">
                      {project.description}
                    </p>
                    <ul className="detail-list project-highlights">
                      {project.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                    <ul
                      className="technology-list"
                      aria-label="Technologies used"
                    >
                      {project.stack.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section page-width" id="experience">
          <div className="section-marker" aria-hidden="true">
            <span>02</span>
            <span className="section-marker-rule" />
            <span>~/experience</span>
          </div>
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

        <section
          className="content-section page-width background-section"
          id="background"
        >
          <div className="section-marker" aria-hidden="true">
            <span>03</span>
            <span className="section-marker-rule" />
            <span>~/background</span>
          </div>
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
            <div className="section-marker contact-marker" aria-hidden="true">
              <span>04</span>
              <span className="section-marker-rule" />
              <span>~/contact</span>
            </div>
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
