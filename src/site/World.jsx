import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { createWorld } from "./world.js";

const LINES = {
  home: "Can’t sleep either? Scroll, I’ll show you around.",
  homeDay: "Good morning! Scroll, I’ll show you around.",
  background: "This is my campus.",
  experience: "And this is where I work.",
  work: "Three of us built this one.",
  contact: "Click a kite to cut it.",
};
const POKED = [
  "Careful, these are new shades.",
  "Chai first. Then code.",
  "Boing.",
  "It works on my street.",
];

const World = forwardRef(function World({ motion }, ref) {
  const canvas = useRef(null);
  const bubble = useRef(null);
  const world = useRef(null);

  useImperativeHandle(ref, () => ({
    setDay: (day) => world.current?.setDay(day),
    measure: () => world.current?.measure(),
    arrive: () => world.current?.jumpTo(),
  }));

  useEffect(() => {
    const clocks = document.querySelectorAll("[data-clock]");
    const box = bubble.current;
    let special = "";
    let shownLine = "";
    let timer = 0;
    let pokes = 0;

    const say = (line) => {
      special = line;
      clearTimeout(timer);
      timer = setTimeout(() => {
        special = "";
      }, 2200);
    };

    world.current = createWorld(canvas.current, {
      day: document.documentElement.dataset.theme === "light",
      onFrame({ stop, moving, minutes, x, y }) {
        const time = `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")} am`;
        clocks.forEach((clock) => {
          if (clock.textContent !== time) clock.textContent = time;
        });
        const day = document.documentElement.dataset.theme === "light";
        const line = special || (stop === "home" && day ? LINES.homeDay : LINES[stop]) || "";
        if (line && line !== shownLine) {
          shownLine = line;
          box.textContent = line;
        }
        box.classList.toggle("is-shown", Boolean(special) || (Boolean(line) && !moving));
        box.style.setProperty("--x", `${x}px`);
        box.style.setProperty("--y", `${y}px`);
      },
    });

    const onClick = (event) => {
      if (event.target.closest("a, button, input, .panel, header")) return;
      const hit = world.current.poke(event.clientX, event.clientY);
      if (hit === "kite") say("Kai po che!");
      if (hit === "vasu") {
        say(POKED[pokes % POKED.length]);
        pokes += 1;
      }
    };
    window.addEventListener("click", onClick);

    const resized = new ResizeObserver(() => world.current?.measure());
    resized.observe(document.getElementById("smooth-content"));

    return () => {
      clearTimeout(timer);
      resized.disconnect();
      window.removeEventListener("click", onClick);
      world.current.destroy();
      world.current = null;
    };
  }, []);

  useEffect(() => world.current?.setAnimated(motion), [motion]);

  return (
    <div className="world" aria-hidden="true">
      <canvas ref={canvas} />
      <p className="bubble" ref={bubble} />
    </div>
  );
});

export default World;
