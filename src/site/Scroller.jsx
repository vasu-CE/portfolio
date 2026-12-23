import { useEffect, useRef } from "react";
import { pageTop } from "./pageTop.js";
import { STOPS } from "./world.js";

const range = () =>
  Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

// Stands in for the browser's scrollbar on devices with a mouse. The wheel,
// keyboard and links scroll as usual, so it is hidden from assistive tech.
export default function Scroller() {
  const track = useRef(null);

  useEffect(() => {
    const rail = track.current;
    const [thumb, ...marks] = rail.children;

    const move = () => {
      thumb.style.top = `${Math.min(1, window.scrollY / range()) * 100}%`;
    };
    const layout = () => {
      marks.forEach((mark, i) => {
        const top = pageTop(document.getElementById(STOPS[i].id));
        mark.style.top = `${Math.min(1, top / range()) * 100}%`;
      });
      move();
    };
    const drag = (event) => {
      const box = rail.getBoundingClientRect();
      window.scrollTo(0, ((event.clientY - box.top) / box.height) * range());
    };
    const grab = (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      rail.setPointerCapture(event.pointerId);
      rail.addEventListener("pointermove", drag);
      drag(event);
    };
    const release = () => rail.removeEventListener("pointermove", drag);

    const resized = new ResizeObserver(layout);
    resized.observe(document.getElementById("smooth-content"));
    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", layout);
    rail.addEventListener("pointerdown", grab);
    rail.addEventListener("lostpointercapture", release);
    return () => {
      resized.disconnect();
      window.removeEventListener("scroll", move);
      window.removeEventListener("resize", layout);
      rail.removeEventListener("pointerdown", grab);
      rail.removeEventListener("lostpointercapture", release);
      release();
    };
  }, []);

  return (
    <div className="scroller" ref={track} aria-hidden="true">
      <img src="/favicon.svg" width="28" height="28" alt="" draggable="false" />
      {STOPS.map(({ id }) => <i key={id} />)}
    </div>
  );
}
