import "./App.css";
import resume from "../resume_vasu.pdf";
import codepieShot from "./assets/codepie-dark.webp";
import {
  EMAIL, codepie, experience, profiles, projects, recognition, skills,
} from "./content.js";
import CopyEmail from "./site/CopyEmail.jsx";
import Header from "./site/Header.jsx";
import Intro from "./site/Intro.jsx";
import LeaderboardLab from "./site/LeaderboardLab.jsx";
import Scoreboard from "./site/Scoreboard.jsx";
import Scroller from "./site/Scroller.jsx";
import World from "./site/World.jsx";
import { useWorldMotion } from "./site/useWorldMotion.js";

const external = { target: "_blank", rel: "noreferrer" };

function Hero() {
  return (
    <section className="hero page" id="home">
      <div className="hero-copy">
        <h1 id="home-title" tabIndex={-1}>Vasu Kamani</h1>
        <p className="tagline">I build software that holds up beyond the demo.</p>
        <p className="hero-text">
          Backend developer at Medkart in Ahmedabad. I like systems that stay
          calm when everyone shows up at once.
        </p>
        <div className="actions">
          <a className="button" href="#work">See what I’ve built</a>
          <a
            className="button button-ghost"
            href={resume}
            download="Vasu-Kamani-Resume.pdf"
          >
            Download resume
          </a>
        </div>
      </div>
    </section>
  );
}

function Scene({ title }) {
  return (
    <div className="scene">
      <h2 className="scene-title" tabIndex={-1}>{title}</h2>
    </div>
  );
}

function CodePie({ motion }) {
  const [jalay, krishnapal] = codepie.team;
  return (
    <article className="codepie" id="codepie">
      <div className="codepie-top panel">
        <div className="codepie-intro">
          <h3>CodePie</h3>
          <p className="lede">
            A competitive programming platform that CHARUSAT uses for practical
            exams and contests. Students submit code, it runs in isolation, and
            the verdict and standings update live.
          </p>
          <p>
            Built by a team of three with{" "}
            <a href={jalay.href} {...external}>{jalay.name}</a> and{" "}
            <a href={krishnapal.href} {...external}>{krishnapal.name}</a>.
          </p>
          <div className="actions">
            <a className="button" href={codepie.url} {...external}>
              Open CodePie
            </a>
            <a className="button button-ghost" href={codepie.contestsUrl} {...external}>
              Browse past contests
            </a>
          </div>
        </div>
        <div className="codepie-shot">
          <img
            src={codepieShot}
            width="1188"
            height="916"
            loading="lazy"
            alt="CodePie’s workspace: a binary search problem on the left, a Python solution on the right, and an Accepted verdict with 11 of 11 tests passed."
          />
        </div>
        <dl className="built">
          {codepie.built.map(({ title, detail }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
        <p className="stack">Built with {codepie.stack}.</p>
      </div>

      <Scoreboard motion={motion} />
      <LeaderboardLab />
    </article>
  );
}

function Project({ name, summary, points, stack, links }) {
  return (
    <article className="project panel">
      <h3>{name}</h3>
      <p className="lede">{summary}</p>
      <ul className="points">
        {points.map((point) => <li key={point}>{point}</li>)}
      </ul>
      <p className="stack">Built with {stack}.</p>
      <p className="project-links">
        {links.map(({ label, href }) => (
          <a key={href} href={href} aria-label={`${name}: ${label}`} {...external}>
            {label}
          </a>
        ))}
      </p>
    </article>
  );
}

export default function App() {
  const { world, wipe, motion, toggleTheme, toggleMotion, leaveIntro } = useWorldMotion();
  return (
    <>
      <a className="skip-link" href="#home">Skip to content</a>
      <World ref={world} motion={motion} />
      <Header motion={motion} onTheme={toggleTheme} onMotion={toggleMotion} />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <Hero />

            <section className="page" id="background">
              <Scene title="Who’s this guy?" />
              <div className="about panel">
                <div className="about-lead">
                  <p className="lede">
                    I’m studying computer engineering at CHARUSAT and writing
                    backend code at Medkart. My favourite projects are the ones
                    where real people turn up and use the thing.
                  </p>
                  <p>
                    CodePie is one of those. At Cognizance’x 2026 I coordinated
                    its inter-college contest, leading 16 volunteers and
                    hosting 100+ teams from 7+ colleges.
                  </p>
                  <p className="muted">
                    B.Tech, Charotar University of Science and Technology, 2023
                    to 2027. CGPA 9.10.
                  </p>
                </div>
                <div>
                  <h3>In my backpack</h3>
                  <dl className="facts">
                    {skills.map(({ label, items }) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{items}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div>
                  <h3>Trophies so far</h3>
                  <dl className="facts">
                    {recognition.map(({ result, event }) => (
                      <div key={event}>
                        <dt>{result}</dt>
                        <dd>{event}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </section>

            <section className="page" id="experience">
              <Scene title="Day jobs" />
              <div className="stack-list">
                {experience.map((job) => (
                  <article className="job panel" key={job.organization}>
                    <div>
                      <h3>{job.organization}</h3>
                      <p>{job.role}</p>
                      <p className="muted">{job.period}</p>
                      <p className="muted">{job.location}</p>
                    </div>
                    <div>
                      <p className="lede">{job.summary}</p>
                      <ul className="points">
                        {job.points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="page" id="work">
              <Scene title="Things I’ve built" />
              <CodePie motion={motion} />
              <div className="project-pair">
                {projects.map((project) => (
                  <Project key={project.name} {...project} />
                ))}
              </div>
            </section>
          </main>

          <footer className="contact page" id="contact">
            <h2 className="scene-title" tabIndex={-1}>Say hello</h2>
            <div className="contact-card panel">
              <p>
                Got a good problem, a job, or a better chai place? I read
                everything.
              </p>
              <a className="email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <div className="actions">
                <CopyEmail />
                <ul className="profiles">
                  {profiles.map(({ label, href }) => (
                    <li key={label}>
                      <a href={href} {...external}>{label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </footer>
        </div>
      </div>

      <Scroller />
      <Intro onLeave={leaveIntro} />
      <canvas className="wipe" ref={wipe} aria-hidden="true" />
    </>
  );
}
