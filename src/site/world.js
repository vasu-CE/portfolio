// The pixel world behind the page: a street in Ahmedabad, by night or by
// morning. Switching theme runs the clock between the two. Everything
// is drawn on a tiny canvas and scaled up by a whole number, so pixels stay
// square. Scrolling moves the camera; the camera moving makes Vasu walk.
import { pageTop } from "./pageTop.js";
import { FRAMES, HAND, HAND_AT, SPRITE, paint } from "./sprites.js";

const BASE_HEIGHT = 150;
const FRAME_MS = 1000 / 30;
const PAN = 0.8;
const DAWN_TICKS = 66; // how long a theme change takes, at 30 frames a second

export const STOPS = [
  { id: "home", night: 0, day: 1.95 },
  { id: "background", night: 0.25, day: 2.25 },
  { id: "experience", night: 0.6, day: 2.5 },
  { id: "work", night: 0.95, day: 2.75 },
  { id: "contact", night: 1.35, day: 3 },
];

// Night, before dawn, sunrise, morning.
const SKIES = [
  ["#050a26", "#0a1444", "#10206a", "#18308c", "#2849ac"],
  ["#0e1a56", "#2a3385", "#59509f", "#a56a9f", "#e59490"],
  ["#2c4fa6", "#6a80c2", "#d796ab", "#f8ad7c", "#ffdc8e"],
  ["#2787d6", "#4da6e4", "#7fc5f0", "#b3e0f6", "#e2f5f4"],
];
const HAZE = {
  far: [["#16267a", 0.86], ["#6d5a9c", 0.8], ["#d38a98", 0.68], ["#8cc3e2", 0.58]],
  mid: [["#101d63", 0.76], ["#4d4688", 0.58], ["#c0788a", 0.34], ["#9fd0ea", 0.14]],
  near: [["#0d1753", 0.58], ["#3d3a7c", 0.4], ["#c9747a", 0.18], ["#ffffff", 0]],
};
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const GLYPHS = {
  A: ["010", "101", "111", "101", "101"],
  C: ["111", "100", "100", "100", "111"],
  D: ["110", "101", "101", "101", "110"],
  E: ["111", "100", "110", "100", "111"],
  H: ["101", "101", "111", "101", "101"],
  I: ["1", "1", "1", "1", "1"],
  K: ["101", "101", "110", "101", "101"],
  M: ["10001", "11011", "10101", "10001", "10001"],
  O: ["111", "101", "101", "101", "111"],
  P: ["111", "101", "111", "100", "100"],
  R: ["110", "101", "110", "101", "101"],
  S: ["111", "100", "111", "001", "111"],
  T: ["111", "010", "010", "010", "010"],
  U: ["101", "101", "101", "101", "111"],
};

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const mix = (a, b, t) => a + (b - a) * t;
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function layer(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, width);
  canvas.height = Math.max(1, height);
  return canvas.getContext("2d");
}

function seeded(seed) {
  let n = seed;
  return () => {
    n = (n * 16807) % 2147483647;
    return n / 2147483647;
  };
}

function box(ctx, color, x, y, w, h) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function disc(ctx, color, cx, cy, r) {
  for (let y = -r; y <= r; y += 1) {
    const half = Math.round(Math.sqrt(r * r - y * y));
    box(ctx, color, cx - half, cy + y, half * 2 + 1, 1);
  }
}

function label(ctx, text, cx, y, color) {
  const glyphs = [...text].map((letter) => GLYPHS[letter]);
  const width = glyphs.reduce((sum, g) => sum + g[0].length + 1, -1);
  let x = Math.round(cx - width / 2);
  glyphs.forEach((glyph) => {
    glyph.forEach((row, dy) =>
      [...row].forEach((on, dx) => on === "1" && box(ctx, color, x + dx, y + dy, 1, 1)),
    );
    x += glyph[0].length + 1;
  });
}

function drawSky(colors, width, height) {
  const ctx = layer(width, height);
  const image = ctx.createImageData(width, height);
  const bands = colors.map(rgb);
  for (let y = 0; y < height; y += 1) {
    const at = (y / height) * 1.12 * (bands.length - 1);
    const band = Math.min(bands.length - 2, Math.floor(at));
    const part = clamp((at - band - 0.25) * 2, 0, 1);
    for (let x = 0; x < width; x += 1) {
      const pick = part > (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16 ? band + 1 : band;
      const i = (y * width + x) * 4;
      image.data.set(bands[pick], i);
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return ctx.canvas;
}

// Distant skyline: flats, minarets, a dome. Drawn once and tiled.
function drawFar(height) {
  const width = 480;
  const ctx = layer(width, height);
  const random = seeded(11);
  const color = "#5a6c9c";
  for (let x = 0; x < width - 10; ) {
    const w = 9 + Math.floor(random() * 16);
    const h = 14 + random() * 26;
    box(ctx, color, x, height - h, Math.min(w, width - x), h);
    if (random() > 0.6) box(ctx, color, x + 3, height - h - 4, 5, 4);
    if (random() > 0.75) box(ctx, color, x + w - 3, height - h - 9, 1, 9);
    x += w + Math.floor(random() * 4);
  }
  [90, 116, 330, 356].forEach((x) => {
    box(ctx, color, x, height - 58, 5, 58);
    [20, 34, 48].forEach((y) => box(ctx, color, x - 1, height - 58 + y, 7, 2));
    box(ctx, color, x + 1, height - 62, 3, 4);
    box(ctx, color, x + 2, height - 66, 1, 4);
  });
  [105, 345].forEach((x) => {
    disc(ctx, color, x, height - 38, 7);
    box(ctx, color, x, height - 49, 1, 5);
    box(ctx, color, x - 8, height - 38, 17, 38);
  });
  return ctx.canvas;
}

// Houses. Lit windows go on their own layer so they can glow after the tint.
function drawHouses(height) {
  const width = 560;
  const body = layer(width, height);
  const glow = layer(width, height);
  const random = seeded(29);
  const walls = ["#c4835f", "#d8ad84", "#7fa39b", "#b7635a", "#cbb08c", "#7f8fb8"];
  let last = -1;
  for (let x = 0; x < width - 24; ) {
    const w = Math.min(28 + Math.floor(random() * 20), width - x);
    const h = 30 + Math.floor(random() * 26);
    let pick = Math.floor(random() * walls.length);
    if (pick === last) pick = (pick + 1) % walls.length;
    last = pick;
    const top = height - h;
    box(body, walls[pick], x, top, w, h);
    box(body, "#00000026", x + w - 4, top, 4, h);
    if (random() > 0.45) {
      for (let i = 0; i < 6; i += 1) box(body, "#8d4638", x - 2 + i * 2, top - i, w + 4 - i * 4, 1);
    } else {
      box(body, "#e8d6bd", x - 1, top - 2, w + 2, 2);
      box(body, "#2b3042", x + 5, top - 9, 8, 7);
      box(body, "#2b3042", x + w - 8, top - 8, 1, 6);
      box(body, "#2b3042", x + w - 11, top - 8, 7, 1);
    }
    for (let wy = top + 6; wy < height - 12; wy += 13) {
      for (let wx = x + 5; wx < x + w - 7; wx += 10) {
        box(body, "#f0e2c8", wx - 1, wy - 1, 7, 9);
        box(body, "#33415f", wx, wy, 5, 7);
        if (random() > 0.52) {
          box(glow, random() > 0.3 ? "#ffcf6b" : "#ff9f55", wx, wy, 5, 7);
          box(glow, "#7a4a2c", wx + 2, wy, 1, 7);
        }
      }
    }
    x += w + 2;
  }
  return { body: body.canvas, glow: glow.canvas };
}

// Landmarks draw onto two contexts: solid things on `c`, lights on `l`.
const LANDMARKS = {
  home(c, l, x, g, tick) {
    // Chai stall
    box(c, "#8d5f42", x - 19, g - 34, 38, 20);
    box(c, "#a8754f", x - 19, g - 27, 38, 1);
    box(c, "#5e3a28", x - 21, g - 15, 42, 15);
    box(c, "#7d5136", x - 21, g - 15, 42, 3);
    box(c, "#3a2418", x - 20, g - 34, 2, 20);
    box(c, "#3a2418", x + 18, g - 34, 2, 20);
    for (let i = 0; i < 8; i += 1)
      box(c, i % 2 ? "#f5ead2" : "#d8443f", x - 24 + i * 6, g - 40, 6, 7 + (i % 2));
    box(c, "#b9c3d6", x - 13, g - 21, 8, 6);
    box(c, "#b9c3d6", x - 5, g - 20, 3, 1);
    box(c, "#7a859d", x - 11, g - 23, 4, 2);
    [2, 6, 10].forEach((i) => box(c, "#d99a5b", x + i, g - 18, 2, 3));
    box(l, "#ffce6a", x - 1, g - 32, 2, 3);
    label(l, "CHAI", x, g - 9, "#ffd98a");
    for (let i = 0; i < 4; i += 1) {
      const rise = (tick * 0.25 + i * 4) % 16;
      l.globalAlpha = 0.5 * (1 - rise / 16);
      box(l, "#ffffff", x - 9 + Math.sin(rise * 0.7 + i) * 2, g - 24 - rise, 1, 2);
    }
    l.globalAlpha = 1;
  },

  background(c, l, x, g) {
    // CHARUSAT
    box(c, "#d9c6a4", x - 56, g - 42, 112, 42);
    box(c, "#b14f3f", x - 58, g - 45, 116, 4);
    box(c, "#e7d8bb", x - 25, g - 57, 50, 57);
    for (let i = 0; i < 9; i += 1) box(c, "#b14f3f", x - 27 + i * 3, g - 58 - i, 54 - i * 6, 1);
    box(c, "#22315e", x - 21, g - 53, 42, 9);
    label(l, "CHARUSAT", x, g - 51, "#ffe3a1");
    for (let i = 0; i < 4; i += 1) box(c, "#f6ecd6", x - 21 + i * 13, g - 40, 3, 36);
    box(c, "#3a4467", x - 5, g - 21, 10, 21);
    box(l, "#ffcf6b", x - 4, g - 20, 3, 18);
    [-50, -39, 30, 41].forEach((dx, i) =>
      [0, 17].forEach((dy, j) => {
        box(c, "#3a4467", x + dx, g - 36 + dy, 8, 10);
        if ((i + j) % 2) box(l, "#ffcf6b", x + dx, g - 36 + dy, 8, 10);
      }),
    );
    box(c, "#c4b28f", x - 30, g - 3, 60, 3);
  },

  experience(c, l, x, g) {
    // Medkart shop
    box(c, "#e9eef2", x - 40, g - 46, 80, 46);
    box(c, "#c3ced8", x - 40, g - 46, 80, 3);
    box(c, "#14855a", x - 42, g - 41, 84, 12);
    label(l, "MEDKART", x - 5, g - 38, "#ffffff");
    box(l, "#ffffff", x + 28, g - 39, 2, 8);
    box(l, "#ffffff", x + 25, g - 36, 8, 2);
    for (let i = 0; i < 14; i += 1)
      box(c, i % 2 ? "#ffffff" : "#2fb57f", x - 42 + i * 6, g - 29, 6, 4);
    box(l, "#ffe9b3", x - 35, g - 23, 44, 18);
    [0, 9].forEach((dy) => {
      box(l, "#9a7a4c", x - 35, g - 16 + dy, 44, 1);
      ["#e2574c", "#3f7fd0", "#2fb57f", "#ffffff", "#e8a13a", "#3f7fd0", "#e2574c"].forEach(
        (color, i) => box(l, color, x - 33 + i * 6, g - 20 + dy, 3, 4),
      );
    });
    box(c, "#31405c", x + 15, g - 23, 17, 23);
    box(l, "#ffe9b3", x + 17, g - 21, 13, 19);
    box(l, "#31405c", x + 23, g - 21, 1, 19);
  },

  work(c, l, x, g, tick) {
    // Contest arena
    box(c, "#26326a", x - 60, g - 24, 120, 24);
    box(c, "#3a4a92", x - 60, g - 24, 120, 3);
    box(c, "#18204a", x - 46, g - 70, 92, 47);
    box(c, "#4a5cae", x - 48, g - 72, 96, 3);
    label(l, "CODEPIE", x, g - 66, "#ffd36b");
    for (let row = 0; row < 5; row += 1) {
      box(l, "#8ea2e6", x - 41, g - 57 + row * 6, 14, 2);
      for (let col = 0; col < 7; col += 1) {
        const phase = (row * 13 + col * 29 + Math.floor(tick / 22)) % 17;
        const color = phase < 8 ? "#35d07f" : phase < 10 ? "#ff6b5e" : "#2c3a78";
        box(l, color, x - 23 + col * 9, g - 58 + row * 6, 7, 4);
      }
    }
    for (let i = 0; i < 17; i += 1) {
      const hop = Math.sin(tick * 0.16 + i * 1.9) > 0.55 ? 1 : 0;
      const shirt = ["#e2574c", "#e8a13a", "#3f9fd0", "#d8dcf0"][i % 4];
      box(c, "#8d5a3c", x - 56 + i * 7, g - 27 - hop, 3, 3);
      box(c, shirt, x - 57 + i * 7, g - 24 - hop, 5, 5);
    }
    [-54, 54].forEach((dx, i) => {
      l.globalAlpha = 0.16;
      for (let y = 0; y < 70; y += 1) {
        const sway = Math.sin(tick * 0.03 + i * 2) * 0.35;
        for (let w = -Math.floor(y / 9); w <= y / 9; w += 1)
          if ((w + y) % 2) box(l, "#fff2c0", x + dx + w + y * sway, g - 26 - y, 1, 1);
      }
      l.globalAlpha = 1;
    });
  },

  contact(c, l, x, g, tick) {
    // The river and a footbridge
    const left = x - 170;
    box(c, "#3f8fc4", left, g - 20, 560, 20);
    for (let i = 0; i < 46; i += 1) {
      const dx = (i * 47 + Math.floor(tick / 6) * (1 + (i % 2))) % 552;
      box(c, i % 3 ? "#78bce0" : "#ffe2a0", left + dx, g - 18 + ((i * 5) % 16), 5, 1);
    }
    for (let i = 0; i <= 150; i += 1) {
      const arch = Math.sin((i / 150) * Math.PI);
      const bx = x - 75 + i;
      box(c, "#f3f6fa", bx, g - 22 - arch * 24, 1, 2);
      if (i % 10 === 0) box(c, "#dfe6ee", bx, g - 22 - arch * 24, 1, arch * 24);
      const stripe = ["#ff5d8f", "#ffb03a", "#36c28a", "#3f7fd0"][Math.floor(i / 10) % 4];
      if (arch > 0.12 && i % 10 > 1) box(c, stripe, bx, g - 20 - arch * 24, 1, 3);
    }
    box(c, "#c9d2de", x - 82, g - 22, 164, 3);
    [-60, 0, 60].forEach((dx) => box(c, "#a9b5c6", x + dx - 2, g - 19, 4, 19));
  },
};

// Half the width each landmark takes up, so street lamps can keep clear.
const FOOTPRINT = { home: 42, background: 76, experience: 60, work: 78, contact: 0 };

const KITES = [
  [0.4, 0.3, "#ff5d8f", "#ffd36b"],
  [0.47, 0.14, "#ffb03a", "#e2574c"],
  [0.61, 0.36, "#36c28a", "#ffffff"],
  [0.6, 0.15, "#e2574c", "#ffd36b"],
  [0.73, 0.27, "#8a5fd6", "#ffb03a"],
  [0.88, 0.11, "#ff5d8f", "#ffffff"],
  [0.95, 0.38, "#3f5fd0", "#ffd36b"],
];

export function createWorld(canvas, { day, onFrame }) {
  const screen = canvas.getContext("2d");
  let W, H, G, scale, compact, skies, far, houses, buffer, lights, stars;
  let stops = [];
  let animated = true;
  let camera = 0;
  let tick = 0;
  let previous = 0;
  let raf = 0;
  let walkPhase = 0;
  let idleTicks = 0;
  let facing = 1;
  let jump = 0;
  let light = day ? 1 : 0; // 0 is night, 1 is day
  let lightTarget = light;
  const cut = new Map();

  const heroX = () => Math.round(W * (compact ? 0.62 : 0.79));

  function measure() {
    stops = STOPS.map(({ id, night, day: morning }) => {
      const top = pageTop(document.getElementById(id));
      return { id, night, day: morning, top };
    });
    const end = document.documentElement.scrollHeight - window.innerHeight;
    // Long sections make for long walks, but neighbouring places always have
    // at least a screen of street between them.
    const apart = W * 0.8 + 70;
    stops.forEach((stop, i) => {
      stop.top = Math.min(stop.top, Math.max(1, end));
      const last = stops[i - 1];
      stop.x = last ? last.x + Math.max(apart, ((stop.top - last.top) / scale) * PAN) : 0;
    });
  }

  function resize() {
    scale = Math.max(2, Math.round(window.innerHeight / BASE_HEIGHT));
    compact = window.innerWidth < 736;
    if (compact) scale = Math.min(scale, 4);
    W = Math.ceil(window.innerWidth / scale);
    H = Math.ceil(window.innerHeight / scale);
    G = H - 20;
    canvas.width = W;
    canvas.height = H;
    canvas.style.width = `${W * scale}px`;
    canvas.style.height = `${H * scale}px`;
    skies = SKIES.map((colors) => drawSky(colors, W, H));
    far = drawFar(90);
    houses = drawHouses(80);
    buffer = layer(W, H);
    lights = layer(W, H);
    const random = seeded(7);
    stars = Array.from({ length: Math.round((W * H) / 260) }, () => ({
      x: Math.floor(random() * W),
      y: Math.floor(random() * H * 0.6),
      beat: random() * 6,
      big: random() > 0.92,
    }));
    measure();
    draw();
  }

  // How far along the walk we are: 0 at the first stop, 4 at the last.
  function journey() {
    for (let i = 1; i < stops.length; i += 1) {
      const [a, b] = [stops[i - 1], stops[i]];
      if (camera <= b.x) return i - 1 + clamp((camera - a.x) / Math.max(1, b.x - a.x), 0, 1);
    }
    return stops.length - 1;
  }

  function timeOf(key, progress) {
    const i = Math.min(stops.length - 2, Math.floor(progress));
    return mix(stops[i][key], stops[i + 1][key], progress - i);
  }

  function timeNow() {
    const eased = light * light * (3 - 2 * light);
    const progress = journey();
    return mix(timeOf("night", progress), timeOf("day", progress), eased);
  }

  // Without motion the camera cuts between places instead of travelling.
  function target() {
    if (animated) {
      for (let i = 1; i < stops.length; i += 1) {
        const [a, b] = [stops[i - 1], stops[i]];
        if (window.scrollY <= b.top)
          return mix(a.x, b.x, clamp((window.scrollY - a.top) / Math.max(1, b.top - a.top), 0, 1));
      }
      return stops.at(-1).x;
    }
    const middle = window.scrollY + window.innerHeight / 2;
    return (stops.findLast((stop) => stop.top <= middle) ?? stops[0]).x;
  }

  const between = (list, time) => {
    const i = Math.min(2, Math.floor(time));
    const part = time - i;
    const [a, b] = [list[i], list[i + 1]];
    const [ca, cb] = [rgb(a[0]), rgb(b[0])];
    const color = ca.map((v, n) => Math.round(mix(v, cb[n], part)));
    return `rgba(${color.join(",")},${mix(a[1], b[1], part)})`;
  };

  function haze(name, time) {
    buffer.globalCompositeOperation = "source-atop";
    buffer.fillStyle = between(HAZE[name], time);
    buffer.fillRect(0, 0, W, H);
    buffer.globalCompositeOperation = "source-over";
    screen.drawImage(buffer.canvas, 0, 0);
    buffer.clearRect(0, 0, W, H);
  }

  function tile(ctx, image, offset, y) {
    let x = -(Math.floor(offset) % image.width);
    if (x > 0) x -= image.width;
    for (; x < W; x += image.width) ctx.drawImage(image, x, y);
  }

  function drawStreet(night) {
    const cam = Math.round(camera);
    const river = LANDMARK_X(4) - 172;
    // Compound wall, stopping at the river
    const wallEnd = clamp(river - cam, 0, W);
    box(buffer, "#b9a48c", 0, G - 13, wallEnd, 13);
    box(buffer, "#d9c7ae", 0, G - 14, wallEnd, 2);
    for (let x = -(cam % 14); x < wallEnd; x += 14) {
      box(buffer, "#9c8873", x, G - 12, 1, 12);
      box(buffer, "#9c8873", x + 7, G - 7, 1, 4);
    }
    // Shrubs over the wall
    for (let i = Math.floor(cam / 47) - 1; i * 47 < cam + W + 20; i += 1) {
      const x = i * 47 - cam;
      if (i * 47 > river - 14 || i % 3 === 0) continue;
      disc(buffer, "#2f7a4c", x, G - 15, 5);
      disc(buffer, "#3f9a5f", x + 6, G - 16, 4);
      box(buffer, i % 2 ? "#ff7fa6" : "#ffd36b", x + 2, G - 18, 1, 1);
      box(buffer, i % 2 ? "#ff7fa6" : "#ffd36b", x + 7, G - 17, 1, 1);
    }

    // Road
    box(buffer, "#c9bda8", 0, G, W, 3);
    box(buffer, "#8f8674", 0, G + 3, W, 1);
    box(buffer, "#4b5068", 0, G + 4, W, H - G);
    for (let x = -(cam % 26); x < W; x += 26) box(buffer, "#d8d3bd", x, G + 15, 12, 1);

    // Poles, wires and street lamps
    const gap = 104;
    const poleTop = G - 74;
    for (let i = Math.floor(cam / gap) - 1; i * gap < cam + W + gap; i += 1) {
      const x = i * gap - cam;
      for (let j = 0; j < 3; j += 1) {
        for (let k = 0; k < gap; k += 1) {
          const sag = Math.sin((k / gap) * Math.PI) * (7 + j * 2);
          box(buffer, "#2a2f45", x + k, poleTop + 5 + j * 4 + sag, 1, 1);
        }
      }
      box(buffer, "#6b6470", x, poleTop, 3, 76);
      box(buffer, "#565063", x - 8, poleTop + 4, 19, 2);
      box(buffer, "#565063", x - 6, poleTop + 9, 15, 2);
      const blocked = stops.some(
        (stop, n) => Math.abs(LANDMARK_X(n) - (i * gap - 16)) < FOOTPRINT[stop.id],
      );
      if (blocked) continue;
      box(buffer, "#565063", x - 15, poleTop + 22, 16, 2);
      box(buffer, "#d8dbe4", x - 19, poleTop + 22, 7, 3);
      if (night > 0.02) {
        lights.globalAlpha = night;
        box(lights, "#fff0b8", x - 18, poleTop + 25, 5, 1);
        for (let y = 0; y < G - poleTop - 22; y += 1) {
          const half = 2 + y * 0.42;
          lights.globalAlpha = night * 0.2 * (1 - y / 70);
          for (let w = -Math.floor(half); w <= half; w += 1)
            if ((w + y + 200) % 2 === 0) box(lights, "#ffe08a", x - 16 + w, poleTop + 26 + y, 1, 1);
        }
        lights.globalAlpha = 1;
      }
    }

    stops.forEach((stop, i) => {
      const x = Math.round(LANDMARK_X(i) - cam);
      if (x > -400 && x < W + 190) LANDMARKS[stop.id](buffer, lights, x, G, tick);
    });
  }

  // Where each landmark stands so that it is on screen at its stop.
  function LANDMARK_X(i) {
    const place = compact ? (i === 0 ? 0.2 : 0.5) : i === 0 ? 0.58 : 0.34;
    return Math.round(stops[i].x + W * place);
  }

  function kitePosition(i, time) {
    const [kx, ky] = KITES[i];
    const rise = Math.max(clamp((time - 2.1) / 0.5, 0, 1), clamp((journey() - 3.1) / 0.7, 0, 1));
    const sway = Math.sin(tick * 0.035 + i * 1.7);
    const fall = cut.has(i) ? (tick - cut.get(i)) * 0.7 : 0;
    return {
      x: Math.round(kx * W + sway * 5 + fall * 0.7),
      y: Math.round(ky * H + (1 - rise) * H * 0.8 + Math.cos(tick * 0.05 + i) * 3 + fall),
      visible: rise > 0,
    };
  }

  function drawKites(time) {
    KITES.forEach(([, , main, accent], i) => {
      const { x, y, visible } = kitePosition(i, time);
      if (!visible || (compact && i % 2)) return;
      if (y > H) {
        // A cut kite comes back once it has drifted off screen.
        if (cut.has(i) && tick - cut.get(i) > 260) cut.delete(i);
        return;
      }
      if (!cut.has(i)) {
        for (let s = 0; s < 60; s += 1)
          box(screen, "#ffffff88", x + s * 0.55, y + 5 + s + Math.sin(s / 14) * 2, 1, 1);
        if (time < 1.8) {
          // After dark, kites carry a string of paper lanterns: tukkals.
          for (let s = 12; s < 58; s += 11) {
            const lx = x + s * 0.55;
            const ly = y + 5 + s + Math.sin(s / 14) * 2;
            screen.globalAlpha = 0.25;
            disc(screen, "#ffb347", Math.round(lx), Math.round(ly) + 2, 4);
            screen.globalAlpha = 1;
            box(screen, "#ffd98a", lx - 1, ly, 3, 4);
            box(screen, "#ff9a3d", lx - 1, ly + 3, 3, 1);
          }
        }
      }
      for (let r = -6; r <= 6; r += 1) {
        const half = 6 - Math.abs(r);
        box(screen, main, x - half, y + r, half, 1);
        box(screen, accent, x, y + r, half + 1, 1);
      }
      box(screen, "#1b1838", x, y - 6, 1, 13);
      box(screen, main, x - 1, y + 7, 3, 2);
      box(screen, accent, x, y + 9, 1, 3);
    });
  }

  function drawVasu(moving) {
    const x = heroX();
    const lift = Math.round(Math.sin(clamp(jump / 16, 0, 1) * Math.PI) * 15);
    const feet = G + 13;
    box(screen, "#05081e77", x - 8 + lift / 5, feet - 1, 17 - lift / 2.5, 2);
    const waving = !moving && (idleTicks > 8 || !animated);
    const map = moving
      ? FRAMES.walk[Math.floor(walkPhase) % 4]
      : waving
        ? FRAMES.wave
        : FRAMES.walk[1];
    const bob = moving && Math.floor(walkPhase) % 2 ? 1 : 0;
    const breathe = waving && animated && Math.floor(tick / 18) % 2 ? 1 : 0;
    const top = feet - SPRITE.height - lift - bob;
    screen.save();
    if (facing < 0) {
      screen.translate(x * 2 + 1, 0);
      screen.scale(-1, 1);
    }
    paint(screen, map, x - 10, top);
    if (waving) paint(screen, HAND, x - 10 + HAND_AT.x, top + HAND_AT.y - breathe);
    screen.restore();
  }

  function draw() {
    const time = timeNow();
    const night = clamp(1 - (time - 0.7) / 1.1, 0, 1);

    const stage = Math.min(2, Math.floor(time));
    screen.globalAlpha = 1;
    screen.drawImage(skies[stage], 0, 0);
    screen.globalAlpha = time - stage;
    screen.drawImage(skies[stage + 1], 0, 0);

    stars.forEach((star) => {
      screen.globalAlpha = night * (0.45 + 0.55 * Math.abs(Math.sin(tick * 0.03 + star.beat)));
      box(screen, "#ffffff", star.x, star.y, 1, 1);
      if (star.big) {
        box(screen, "#9fb8ff", star.x - 1, star.y, 3, 1);
        box(screen, "#9fb8ff", star.x, star.y - 1, 1, 3);
      }
    });
    screen.globalAlpha = 1;

    const moonY = Math.round(H * (compact ? 0.47 : 0.2) + time * H * 0.42);
    if (time < 1.9) {
      const moonX = Math.round(W * (compact ? 0.82 : 0.86));
      disc(screen, "#f7ecc6", moonX, moonY, 9);
      disc(screen, "#dccb98", moonX - 3, moonY - 2, 2);
      disc(screen, "#dccb98", moonX + 4, moonY + 3, 1);
    }
    if (time > 1.3) {
      const sunY = Math.round(mix(H * 0.95, H * 0.3, clamp((time - 1.3) / 1.7, 0, 1)));
      const sunX = Math.round(W * (compact ? 0.24 : 0.55));
      screen.globalAlpha = 0.28;
      disc(screen, "#fff0b0", sunX, sunY, 21);
      screen.globalAlpha = 1;
      disc(screen, "#ffe27a", sunX, sunY, 14);
    }

    // Clouds
    for (let i = 0; i < 6; i += 1) {
      const span = W + 70;
      const x = ((((i * 83 + tick * 0.03 * (1 + (i % 3)) - camera * 0.06) % span) + span) % span) - 35;
      const y = H * (0.1 + ((i * 37) % 40) / 100);
      screen.globalAlpha = 0.14 + clamp(time / 3, 0, 1) * 0.6;
      box(screen, "#ffffff", x, y, 26, 3);
      box(screen, "#ffffff", x + 5, y - 2, 14, 2);
      box(screen, "#ffffff", x + 9, y + 3, 22, 2);
    }
    screen.globalAlpha = 1;

    tile(buffer, far, camera * 0.14, G - 98);
    box(buffer, "#5a6c9c", 0, G - 8, W, 8);
    haze("far", time);

    drawKites(time);

    // Houses give way to open river at the end of the walk.
    const riverEdge = LANDMARK_X(4) - 172 - camera;
    const shown = clamp(Math.round(riverEdge), 0, W);
    const layers = [[buffer, houses.body], [lights, houses.glow]];
    layers.forEach(([ctx, image]) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, shown, H);
      ctx.clip();
      ctx.globalAlpha = ctx === lights ? night : 1;
      tile(ctx, image, camera * 0.45, G - 80);
      ctx.restore();
    });
    haze("mid", time);
    screen.drawImage(lights.canvas, 0, 0);
    lights.clearRect(0, 0, W, H);

    drawStreet(night);
    haze("near", time);
    screen.drawImage(lights.canvas, 0, 0);
    lights.clearRect(0, 0, W, H);

    const moving = animated && idleTicks === 0;
    drawVasu(moving);

    const near = stops.find((stop) => Math.abs(camera - stop.x) < W * 0.4);
    onFrame({
      stop: near?.id,
      moving,
      minutes: Math.round(120 + (time / 3) * 480),
      x: heroX() * scale,
      y: (G + 13 - SPRITE.height) * scale,
    });
  }

  function loop(now) {
    raf = requestAnimationFrame(loop);
    if (now - previous < FRAME_MS - 2) return;
    previous = now;
    tick += 1;
    const step = (target() - camera) * 0.16;
    camera += step;
    if (Math.abs(step) > 0.12) {
      idleTicks = 0;
      facing = step > 0 ? 1 : -1;
      walkPhase += clamp(Math.abs(step) * 0.18, 0.16, 0.45);
    } else {
      idleTicks += 1;
      if (idleTicks > 30) facing = 1;
    }
    if (jump > 0) jump -= 1;
    if (light !== lightTarget)
      light = clamp(light + Math.sign(lightTarget - light) / DAWN_TICKS, 0, 1);
    draw();
  }

  const still = () => {
    camera = target();
    draw();
  };

  function run() {
    cancelAnimationFrame(raf);
    window.removeEventListener("scroll", still);
    if (animated) {
      if (!document.hidden) raf = requestAnimationFrame(loop);
    } else {
      window.addEventListener("scroll", still, { passive: true });
      still();
    }
  }

  resize();
  camera = target();
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", run);

  return {
    setAnimated(value) {
      animated = value;
      run();
    },
    setDay(value) {
      lightTarget = value ? 1 : 0;
      if (!animated) {
        light = lightTarget;
        draw();
      }
    },
    measure() {
      measure();
      if (!animated) still();
    },
    jumpTo() {
      camera = target();
    },
    // Returns what was hit: "vasu", "kite" or nothing.
    poke(clientX, clientY) {
      if (!animated) return null;
      const [x, y] = [clientX / scale, clientY / scale];
      const time = timeNow();
      for (let i = 0; i < KITES.length; i += 1) {
        const kite = kitePosition(i, time);
        if ((compact && i % 2) || !kite.visible || cut.has(i)) continue;
        if (Math.abs(kite.x - x) < 10 && Math.abs(kite.y - y) < 11) {
          cut.set(i, tick);
          return "kite";
        }
      }
      if (Math.abs(heroX() - x) < 13 && y > G - 17 && y < G + 15) {
        if (jump <= 0) jump = 16;
        return "vasu";
      }
      return null;
    },
    destroy() {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", still);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", run);
    },
  };
}
