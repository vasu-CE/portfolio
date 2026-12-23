// The scoreboard keeps one append-only list of submissions and derives
// everything else (cells, scores, ranks) from it on demand.

export const PROBLEMS = ["A", "B", "C", "D", "E", "F"];
export const VISITOR = "you";
export const CONTEST_START = 100; // the board opens mid-contest
export const CONTEST_END = 180;
export const WRONG_PENALTY = 20;
const JUDGE_MINUTES = 3;

export const TEAMS = [
  { id: "segfault", name: "Segfaulters" },
  { id: "offbyone", name: "Off by One" },
  { id: "greedy", name: "Greedy Lot" },
  { id: "null", name: "Null Pointers" },
  { id: "stack", name: "Stackless" },
  { id: "brute", name: "Brute Force" },
  { id: VISITOR, name: "You" },
];

// [minute, team, problem, accepted]
const SCRIPT = [
  [9, "offbyone", "A", 1],
  [12, "segfault", "A", 1],
  [16, "null", "A", 0],
  [19, "greedy", "A", 1],
  [22, "null", "A", 1],
  [27, "brute", "A", 1],
  [31, "segfault", "B", 1],
  [38, "stack", "A", 1],
  [44, "offbyone", "D", 0],
  [49, "greedy", "B", 1],
  [55, "offbyone", "D", 1],
  [61, "stack", "B", 0],
  [66, "null", "B", 1],
  [73, "brute", "C", 0],
  [80, "segfault", "C", 0],
  [86, "offbyone", "B", 1],
  [93, "stack", "B", 1],
  [98, "greedy", "D", 1],
  [104, "null", "E", 1],
  [109, "segfault", "C", 1],
  [114, "brute", "B", 1],
  [119, "stack", "D", 1],
  [123, "null", "D", 1],
  [128, "greedy", "F", 0],
  [133, "offbyone", "E", 1],
  [138, "brute", "C", 0],
  [143, "stack", "E", 1],
  [148, "segfault", "D", 1],
  [153, "null", "C", 1],
  [158, "greedy", "E", 1],
  [163, "brute", "D", 1],
  [168, "offbyone", "C", 1],
  [173, "segfault", "E", 1],
];

export const SCRIPTED = SCRIPT.map(([at, team, problem, ok]) => ({
  at,
  team,
  problem,
  ok: Boolean(ok),
  judgedAt: at + JUDGE_MINUTES,
}));

// Two problems trip everyone up on the first attempt.
const TRICKY = new Set(["C", "F"]);
export const judgeVisitor = (problem, previousAttempts) =>
  !TRICKY.has(problem) || previousAttempts > 0;

function cellFor(submissions, now) {
  let tries = 0;
  for (const submission of submissions) {
    if (submission.judgedAt > now) return { state: "judging", tries };
    if (submission.ok) return { state: "accepted", tries, at: submission.at };
    tries += 1;
  }
  return { state: tries ? "wrong" : "empty", tries };
}

export function standings(submissions, now) {
  const rows = TEAMS.map((team) => {
    const cells = PROBLEMS.map((problem) =>
      cellFor(
        submissions.filter(
          (s) => s.team === team.id && s.problem === problem && s.at <= now,
        ),
        now,
      ),
    );
    const accepted = cells.filter((cell) => cell.state === "accepted");
    return {
      ...team,
      cells,
      solved: accepted.length,
      penalty: accepted.reduce(
        (sum, cell) => sum + cell.at + cell.tries * WRONG_PENALTY,
        0,
      ),
    };
  });

  const order = [...rows].sort(
    (a, b) => b.solved - a.solved || a.penalty - b.penalty,
  );
  return rows.map((row) => ({ ...row, rank: order.indexOf(row) + 1 }));
}

export const formatClock = (minutes) => {
  const whole = Math.floor(minutes);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
};

export const ordinal = (n) => {
  const tail = n % 100;
  if (tail >= 11 && tail <= 13) return `${n}th`;
  return `${n}${{ 1: "st", 2: "nd", 3: "rd" }[n % 10] ?? "th"}`;
};
