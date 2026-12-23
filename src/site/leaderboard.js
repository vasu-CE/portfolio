// A one-minute model of the three CodePie leaderboard designs. The batch
// interval is a value chosen for the illustration, not a production setting.
export const BATCH_SECONDS = 30;

// Evenly spread but irregular-looking positions in [0, 60), without randomness
// so the server and the browser render the same thing.
export function spread(count, seed) {
  return Array.from(
    { length: count },
    (_, i) => (((i + 1) * 0.6180339887 + seed) % 1) * 60,
  ).sort((a, b) => a - b);
}

export function compare(submissions, views) {
  const batches = Array.from(
    { length: 60 / BATCH_SECONDS },
    (_, i) => i * BATCH_SECONDS,
  );
  return [
    {
      id: "v1",
      title: "Recalculate on every verdict",
      work: spread(submissions, 0.13),
      runs: submissions,
      delay: 0,
      lesson:
        "Every verdict set off a recalculation, so the database worked hardest exactly when the contest was busiest.",
    },
    {
      id: "v2",
      title: "Update in batches",
      work: batches,
      runs: batches.length,
      delay: BATCH_SECONDS,
      lesson:
        "A scheduled job made the cost flat, but between runs people were looking at old standings.",
    },
    {
      id: "v3",
      title: "Work it out when someone looks",
      work: spread(views, 0.41),
      runs: views,
      delay: 0,
      lesson:
        "Only submissions are stored. One indexed query ranks them when the page is opened. Nothing goes stale, and the cost follows readers instead of the submission rush.",
    },
  ];
}
