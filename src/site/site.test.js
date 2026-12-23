import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CONTEST_END, CONTEST_START, PROBLEMS, SCRIPTED, TEAMS, VISITOR,
  formatClock, judgeVisitor, ordinal, standings,
} from "./contest.js";
import { compare, spread } from "./leaderboard.js";

const row = (rows, id) => rows.find((r) => r.id === id);
const sub = (problem, at, ok) => ({ team: VISITOR, problem, at, judgedAt: at, ok });

test("ranks are a permutation at every minute", () => {
  for (let now = CONTEST_START; now <= CONTEST_END; now += 1) {
    const ranks = standings(SCRIPTED, now).map((r) => r.rank).sort();
    assert.deepEqual(ranks, TEAMS.map((_, i) => i + 1));
  }
});

test("a submission is judging until its verdict, then counts", () => {
  const s = [{ ...sub("A", 110, true), judgedAt: 112 }];
  assert.equal(row(standings(s, 109), VISITOR).cells[0].state, "empty");
  assert.equal(row(standings(s, 111), VISITOR).cells[0].state, "judging");
  assert.equal(row(standings(s, 111), VISITOR).solved, 0);
  assert.equal(row(standings(s, 112), VISITOR).solved, 1);
});

test("wrong attempts add 20 minutes only once solved", () => {
  const wrong = [sub("C", 110, false)];
  assert.equal(row(standings(wrong, 120), VISITOR).penalty, 0);
  const solved = [...wrong, sub("C", 115, true)];
  assert.equal(row(standings(solved, 120), VISITOR).penalty, 135);
});

test("a visitor who solves everything wins, even after the clock stops", () => {
  const s = [...SCRIPTED];
  for (const problem of PROBLEMS) {
    let tries = 0;
    while (!judgeVisitor(problem, tries)) {
      s.push(sub(problem, CONTEST_END, false));
      tries += 1;
    }
    s.push(sub(problem, CONTEST_END, true));
  }
  assert.equal(row(standings(s, CONTEST_END), VISITOR).rank, 1);
});

test("no team resubmits a problem it has solved, and all are judged in time", () => {
  const solved = new Set();
  for (const s of SCRIPTED) {
    const key = s.team + s.problem;
    assert.ok(!solved.has(key), key);
    if (s.ok) solved.add(key);
    assert.ok(s.judgedAt <= CONTEST_END);
  }
});

test("formatting", () => {
  assert.equal(formatClock(100.9), "1:40");
  assert.equal(formatClock(180), "3:00");
  assert.deepEqual([1, 2, 3, 4, 11, 22].map(ordinal), ["1st", "2nd", "3rd", "4th", "11th", "22nd"]);
});

test("leaderboard model: v1 follows submissions, v2 is flat, v3 follows views", () => {
  const [v1, v2, v3] = compare(1000, 40);
  assert.deepEqual([v1.runs, v2.runs, v3.runs], [1000, 2, 40]);
  assert.equal(compare(100, 40)[1].runs, v2.runs);
  for (const v of [v1, v2, v3]) assert.equal(v.work.length, v.runs);
  assert.ok(spread(1000, 0.4).every((t) => t >= 0 && t < 60));
});
