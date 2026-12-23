import { useCallback, useEffect, useRef, useState } from "react";

const remember = (store, key, value) => {
  try {
    window[store].setItem(key, value);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
};

// Ties the page to the world: theme, motion, the intro and travel between
// sections. Everything still works as plain links and scrolling without it.
export function useWorldMotion() {
  const world = useRef(null);
  const wipe = useRef(null);
  const engine = useRef(null);
  const [motion, setMotion] = useState(false);

  useEffect(() => setMotion(document.documentElement.dataset.motion === "on"), []);

  useEffect(() => {
    if (!motion) return undefined;
    let cancelled = false;
    const loading = import("./motion.js").then(({ startMotion }) => {
      if (cancelled) return null;
      return startMotion({
        wipeCanvas: wipe.current,
        onLayout: () => world.current?.measure(),
        onArrive: () => {
          world.current?.measure();
          world.current?.arrive();
        },
      });
    });
    loading
      .then((started) => {
        if (cancelled) started?.stop();
        else engine.current = started;
      })
      .catch((error) => console.error("Motion failed to load; using plain scrolling.", error));
    return () => {
      cancelled = true;
      engine.current?.stop();
      engine.current = null;
    };
  }, [motion]);

  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.('a[href^="#"]');
      if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const place = document.getElementById(link.hash.slice(1));
      if (!place) return;
      event.preventDefault();
      const arrive = () => {
        window.history.pushState(null, "", link.hash);
        (place.querySelector("h1, h2") ?? place).focus({ preventScroll: true });
      };
      if (engine.current) {
        engine.current.travel(place, arrive);
      } else {
        place.scrollIntoView();
        arrive();
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    remember("localStorage", "theme", root.dataset.theme);
    world.current?.setDay(root.dataset.theme === "light");
  }, []);

  const toggleMotion = useCallback(() => {
    setMotion((current) => {
      const next = current ? "off" : "on";
      document.documentElement.dataset.motion = next;
      remember("localStorage", "motion", next);
      return !current;
    });
  }, []);

  const leaveIntro = useCallback(() => {
    const hide = () => {
      delete document.documentElement.dataset.intro;
      document.getElementById("home-title").focus({ preventScroll: true });
    };
    remember("sessionStorage", "intro", "seen");
    if (engine.current) engine.current.leaveIntro(hide);
    else hide();
  }, []);

  return { world, wipe, motion, toggleTheme, toggleMotion, leaveIntro };
}
