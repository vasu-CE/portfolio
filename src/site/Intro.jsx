import { useEffect, useRef } from "react";

const HOLD_MS = 3600;

// Shown once per visit. The markup is always there; index.html decides before
// first paint whether it is visible, so it never flashes in late.
export default function Intro({ onLeave }) {
  const start = useRef(null);
  const leave = useRef(onLeave);
  leave.current = onLeave;

  useEffect(() => {
    if (document.documentElement.dataset.intro !== "on") return undefined;
    let left = false;
    const go = () => {
      if (left) return;
      left = true;
      stop();
      leave.current();
    };
    const timer = setTimeout(go, HOLD_MS);
    const events = ["wheel", "touchmove", "keydown", "click"];
    const stop = () => {
      clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, go));
    };
    events.forEach((name) => window.addEventListener(name, go, { passive: true }));
    start.current.focus({ preventScroll: true });
    return stop;
  }, []);

  return (
    <div className="intro">
      <div className="intro-light">
        <img src="/favicon.svg" width="280" height="280" alt="" />
      </div>
      <p className="intro-name">Vasu Kamani</p>
      <p className="intro-line">Backend developer. Works fine after dark.</p>
      <div className="intro-bar"><span /></div>
      <button type="button" className="button" ref={start}>Start walking</button>
    </div>
  );
}
