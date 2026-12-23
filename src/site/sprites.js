// Every character pixel lives here. The walking sprite, the intro portrait and
// the favicon (npm run icons) are all drawn from these maps.
export const PALETTE = {
  K: "#1b1838", // hair
  k: "#34305e", // hair shine
  S: "#e2a273", // skin
  s: "#b97850", // skin shadow
  B: "#080a1c", // sunglasses
  W: "#a9c4ff", // lens glint
  M: "#8e2f3c", // mouth
  G: "#1f9d63", // jacket
  g: "#13704a", // jacket shadow
  T: "#15172e", // tee
  N: "#33457f", // jeans
  n: "#25335f",
  O: "#f4f1e8", // shoes
};

export const HEAD = [
  "......KKKKKKKK......",
  "....KKKKKKkkKKKK....",
  "...KKKKKKKKKkkKKK...",
  "..KKKKKKKKKKKKKKKK..",
  "..KKKKKKKKKKKKKSKK..",
  "..KKKKKKKKKKSSSSSK..",
  "..KKKKKKKSSSSSSSSK..",
  "..KKKSSSSSSSSSSSSS..",
  "..KBBBBBBBBBBBBBBBB.",
  ".SSSBBWBBBSBBWBBBB..",
  ".SsSBWBBBBSBWBBBBS..",
  "..SSSBBBBSSSBBBBSS..",
  "..SSSSSSSSSSSSSSSS..",
  "...SSSSSSSSMMMSSS...",
  "...sSSSSSSSSMMSSs...",
  ".....ssssssssss.....",
];

const BODY = [
  ".....GGTTTTTTGG.....",
  "....GGGTTTTTTGGG....",
  "...GGGGTTTTTTGGGG...",
  "...GgGGTTTTTTGGgG...",
  "...GgGGTTTTTTGGgG...",
  "...SSGGTTTTTTGGSS...",
  ".....GGTTTTTTGG.....",
];

// The same torso with the far arm raised.
const BODY_WAVE = [
  ".....GGTTTTTTGGG....",
  "....GGGTTTTTTGGGGG..",
  "...GGGGTTTTTTGGgGG..",
  "...GgGGTTTTTTGG.....",
  "...GgGGTTTTTTGG.....",
  "...SSGGTTTTTTGG.....",
  ".....GGTTTTTTGG.....",
];

const LEGS = {
  stand: [
    ".....NNNNNNNNNN.....",
    ".....NNNNnNNNNN.....",
    ".....NNNN..NNNN.....",
    ".....NNNN..NNNN.....",
    ".....OOOOO.OOOOO....",
  ],
  stride: [
    ".....NNNNNNNNNN.....",
    "....NNNNnnNNNNNN....",
    "...NNNNN....NNNNN...",
    "..nNNN.......NNNN...",
    "..OOOO.......OOOOO..",
  ],
  pass: [
    ".....NNNNNNNNNN.....",
    "......NNNnnNNN......",
    "......NNNnnNN.......",
    ".......NNNNn........",
    ".......OOOOO........",
  ],
  cross: [
    ".....NNNNNNNNNN.....",
    "....nnnnNNNNNNNN....",
    "...nnnnn....NNNNN...",
    "..nnnn.......NNNN...",
    "..OOOO.......OOOOO..",
  ],
};

// Two fingers up, drawn beside the head.
export const HAND = ["S..S.", "S..S.", "SS.SS", ".S.S.", ".SSS.", "SSSS.", "SSSs.", ".GG..", ".GG.."];
export const HAND_AT = { x: 18, y: 9 };

export const SPRITE = { width: 24, height: 28 };

export const FRAMES = {
  wave: [...HEAD, ...BODY_WAVE, ...LEGS.stand],
  walk: ["stride", "pass", "cross", "pass"].map((legs) => [
    ...HEAD,
    ...BODY,
    ...LEGS[legs],
  ]),
};

export function paint(ctx, map, x, y, palette = PALETTE) {
  map.forEach((line, row) => {
    for (let col = 0; col < line.length; col += 1) {
      const color = palette[line[col]];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(x + col, y + row, 1, 1);
    }
  });
}

// A 28 by 28 round badge: head and shoulders, peace sign, moonlit sky, gold
// ring. Pixels outside the ring are null.
export function portraitPixels() {
  const size = 28;
  const grid = Array.from({ length: size }, (_, y) =>
    Array.from({ length: size }, (_, x) => {
      const moon = (x - 20.5) ** 2 + (y - 6) ** 2 < 7;
      if (moon) return "#ffd36b";
      if ((x === 5 && y === 6) || (x === 24 && y === 11) || (x === 11 && y === 3)) return "#ffffff";
      return y > 18 ? "#2746b8" : "#1b2f94";
    }),
  );
  const stamp = (map, ox, oy) =>
    map.forEach((line, y) =>
      [...line].forEach((key, x) => {
        if (PALETTE[key] && grid[y + oy]?.[x + ox]) grid[y + oy][x + ox] = PALETTE[key];
      }),
    );
  stamp([...HEAD, ...BODY_WAVE], 1, 7);
  stamp(HAND, 20, 15);
  return grid.map((row, y) =>
    row.map((color, x) => {
      const reach = Math.hypot(x - 13.5, y - 13.5);
      if (reach > 14.2) return null;
      return reach > 12.9 ? "#ffc23d" : color;
    }),
  );
}

export function portraitSvg() {
  const grid = portraitPixels();
  let rects = "";
  grid.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      let end = x + 1;
      while (row[end] === row[x]) end += 1;
      if (row[x]) rects += `<path fill="${row[x]}" d="M${x} ${y}h${end - x}v1H${x}z"/>`;
      x = end;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" shape-rendering="crispEdges">${rects}</svg>\n`;
}
