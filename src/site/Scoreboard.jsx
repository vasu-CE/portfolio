import { useEffect, useRef, useState } from "react";
import {
  CONTEST_END, CONTEST_START, PROBLEMS, SCRIPTED, VISITOR, WRONG_PENALTY,
  formatClock, judgeVisitor, ordinal, standings,
} from "./contest.js";

const TICK_MS = 100;
const MINUTES_PER_TICK = 0.5; // the last 80 minutes play in 16 seconds
const VERDICT_MS = 900;

const cellText = {
  empty: () => "",
  judging: () => "…",
  accepted: ({ tries }) => (tries ? `+${tries}` : "+"),
  wrong: ({ tries }) => `−${tries}`,
};

const cellLabel = {
  empty: () => "not tried",
  judging: () => "judging",
  accepted: ({ tries, at }) =>
    `accepted at ${formatClock(at)}${tries ? ` after ${tries} wrong` : ""}`,
  wrong: ({ tries }) => `${tries} wrong`,
};

export default function Scoreboard({ motion }) {
  const [now, setNow] = useState(CONTEST_START);
  const [playing, setPlaying] = useState(false);
  const [mine, setMine] = useState([]);
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);
  const boardRef = useRef(null);
  const timers = useRef(new Set());

  const over = now >= CONTEST_END;
  const rows = standings([...SCRIPTED, ...mine], now);
  const me = rows.find((row) => row.id === VISITOR);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(boardRef.current);
    const pending = timers.current;
    return () => {
      observer.disconnect();
      pending.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => setPlaying(motion), [motion]);

  useEffect(() => {
    if (!playing || !visible || over) return undefined;
    const id = setInterval(
      () => setNow((t) => Math.min(CONTEST_END, t + MINUTES_PER_TICK)),
      TICK_MS,
    );
    return () => clearInterval(id);
  }, [playing, visible, over]);

  const submit = (problem) => {
    const attempts = mine.filter((s) => s.problem === problem);
    const cell = me.cells[PROBLEMS.indexOf(problem)];
    if (cell.state === "judging" || cell.state === "accepted") return;

    const ok = judgeVisitor(problem, attempts.length);
    const submission = {
      team: VISITOR,
      problem,
      at: Math.floor(now),
      judgedAt: Infinity,
      ok,
    };
    setMine((list) => [...list, submission]);
    setMessage(`Judging problem ${problem}.`);

    const timer = setTimeout(() => {
      timers.current.delete(timer);
      setMine((list) =>
        list.map((s) => (s === submission ? { ...s, judgedAt: s.at } : s)),
      );
      setMessage(
        ok
          ? `Problem ${problem} accepted.`
          : `Wrong answer on ${problem}. That costs ${WRONG_PENALTY} minutes if you solve it. Try again.`,
      );
    }, VERDICT_MS);
    timers.current.add(timer);
  };

  const replay = () => {
    timers.current.forEach(clearTimeout);
    timers.current.clear();
    setMine([]);
    setMessage("");
    setNow(CONTEST_START);
    setPlaying(true);
  };

  let prompt = "Your row is live. Pick a problem to submit.";
  if (message) {
    prompt = message;
    if (message.endsWith("accepted.")) {
      prompt +=
        me.solved === PROBLEMS.length
          ? " That’s all six. You win."
          : ` You’re ${ordinal(me.rank)}.`;
    }
  } else if (over) {
    prompt = "Time’s up for them, not for you. Pick a problem to submit.";
  }

  return (
    <section className="board panel" ref={boardRef} aria-labelledby="board-title">
      <div className="board-bar">
        <h4 id="board-title">Your turn: a practice contest</h4>
        <p className="board-clock">
          <span>{formatClock(now)}</span> of {formatClock(CONTEST_END)}
        </p>
        <button
          type="button"
          className="quiet-button"
          onClick={over ? replay : () => setPlaying((value) => !value)}
        >
          {over ? "Replay" : playing ? "Pause" : "Play"}
        </button>
      </div>

      <table>
        <caption className="sr-only">
          Simulated contest standings with made-up teams. Submit from the row
          named You.
        </caption>
        <thead>
          <tr>
            <th scope="col" className="col-rank">
              <span className="sr-only">Rank</span>
            </th>
            <th scope="col" className="col-team">Team</th>
            {PROBLEMS.map((problem) => (
              <th scope="col" className="col-problem" key={problem}>
                {problem}
              </th>
            ))}
            <th scope="col" className="col-total">Solved</th>
            <th scope="col" className="col-total">Penalty</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => {
            const isMe = row.id === VISITOR;
            return (
              <tr
                key={row.id}
                className={isMe ? "is-me" : undefined}
                style={{ "--shift": row.rank - 1 - index }}
              >
                <td className="col-rank">{row.rank}</td>
                <th scope="row" className="col-team">{row.name}</th>
                {row.cells.map((cell, i) => {
                  const problem = PROBLEMS[i];
                  const label = cellLabel[cell.state](cell);
                  const text = cellText[cell.state](cell);
                  const done =
                    cell.state === "accepted" || cell.state === "judging";
                  return (
                    <td className="col-problem" key={problem}>
                      {isMe ? (
                        <button
                          type="button"
                          className={`cell is-${cell.state}`}
                          aria-disabled={done}
                          aria-label={`Submit problem ${problem}, ${label}`}
                          onClick={() => submit(problem)}
                        >
                          {text || problem}
                        </button>
                      ) : (
                        <span className={`cell is-${cell.state}`}>
                          <span aria-hidden="true">{text}</span>
                          <span className="sr-only">{label}</span>
                        </span>
                      )}
                    </td>
                  );
                })}
                <td className="col-total">{row.solved}</td>
                <td className="col-total">{row.penalty}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="board-foot">
        <p className="board-prompt" role="status">{prompt}</p>
        <p className="board-note">
          A simulation with made-up teams. Like CodePie, it stores only
          submissions and works out the ranking from them.
        </p>
      </div>
    </section>
  );
}
