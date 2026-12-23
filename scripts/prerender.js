// Writes the rendered page into dist/index.html so it can be read before, or
// without, JavaScript. Runs after the client and server builds.
import { readFile, readdir, writeFile } from "node:fs/promises";

const page = new URL("../dist/index.html", import.meta.url);
const { render } = await import(new URL("../dist-ssr/entry-server.js", import.meta.url));

const assets = await readdir(new URL("../dist/assets/", import.meta.url));
const fonts = [/^archivo-latin-wght-normal.*\.woff2$/, /^jersey-15-latin-400-normal.*\.woff2$/].map(
  (pattern) => assets.find((name) => pattern.test(name)),
);
const slot = '<div id="root"></div>';
const html = await readFile(page, "utf8");
if (fonts.includes(undefined) || !html.includes(slot)) {
  throw new Error("Prerender failed: missing a font file or the empty #root element.");
}

await writeFile(
  page,
  html
    .replace(slot, () => `<div id="root">${render()}</div>`)
    .replace(
      "</title>",
      `</title>${fonts
        .map((font) => `\n    <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`)
        .join("")}`,
    ),
);
console.log("Prerendered dist/index.html");
