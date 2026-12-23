// Regenerates public/favicon.svg from the character sprite.
import { writeFile } from "node:fs/promises";
import { portraitSvg } from "../src/site/sprites.js";

await writeFile(new URL("../public/favicon.svg", import.meta.url), portraitSvg());
console.log("Wrote public/favicon.svg");
