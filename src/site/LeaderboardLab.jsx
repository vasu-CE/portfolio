import { useState } from "react";
import { BATCH_SECONDS, compare } from "./leaderboard.js";

const WIDTH = 600;
const HEIGHT = 36;
const number = new Intl.NumberFormat("en-IN");

const ticks = (times) =>
  times.map((t) => `M${((t / 60) * (WIDTH - 2) + 1).toFixed(1)} 0V${HEIGHT}`).join("");

function Slider({ id, label, value, onChange, ...range }) {
  return (
    <div className="slider">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{number.format(value)} a minute</output>
      <input
        id={id}
        type="range"
        value={value}
        aria-valuetext={`${number.format(value)} a minute`}
        onChange={(event) => onChange(Number(event.target.value))}
        {...range}
      />
    </div>
  );
}

export default function LeaderboardLab() {
  const [submissions, setSubmissions] = useState(300);
  const [views, setViews] = useState(40);

  return (
    <section className="lab panel" aria-labelledby="lab-title">
      <div className="lab-intro">
        <h4 id="lab-title">Three tries at one leaderboard</h4>
        <p>
          Ranking a contest is easy until everyone submits at once. The
          leaderboard was redesigned twice. Change the traffic to see why.
        </p>
      </div>

      <div className="lab-controls">
        <Slider
          id="lab-submissions"
          label="Submissions"
          min={20}
          max={1000}
          step={20}
          value={submissions}
          onChange={setSubmissions}
        />
        <Slider
          id="lab-views"
          label="Leaderboard opens"
          min={5}
          max={200}
          step={5}
          value={views}
          onChange={setViews}
        />
      </div>

      <ol className="lab-versions">
        {compare(submissions, views).map((version) => (
          <li key={version.id}>
            <div className="lab-text">
              <h5>{version.title}</h5>
              <p>{version.lesson}</p>
            </div>
            <div className="lab-plot">
              <p>
                <strong>{number.format(version.runs)}</strong>{" "}
                ranking {version.runs === 1 ? "query" : "queries"} a minute,{" "}
                {version.delay
                  ? `up to ${version.delay} seconds out of date`
                  : "always current"}
              </p>
              <svg
                viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d={ticks(version.work)} vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
          </li>
        ))}
      </ol>
      <p className="lab-note">
        Each line is one ranking query within a minute. This is a simplified
        model, and the {BATCH_SECONDS}-second batch is an example interval.
      </p>
    </section>
  );
}
