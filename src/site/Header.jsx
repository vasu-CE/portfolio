import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Pause, Play, Sun, X } from "lucide-react";
import resume from "../../resume_vasu.pdf";

const links = [
  { label: "About", id: "background" },
  { label: "Jobs", id: "experience" },
  { label: "Projects", id: "work" },
  { label: "Say hello", id: "contact" },
];

export default function Header({ motion, onTheme, onMotion }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const menuButton = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) setActive(target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ["home", ...links.map(({ id }) => id)].forEach((id) =>
      observer.observe(document.getElementById(id)),
    );
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark" href="#home" onClick={close}>
          <img src="/favicon.svg" width="40" height="40" alt="" />
          <span className="sr-only">Vasu Kamani, back to the start</span>
          <span className="clock" data-clock aria-hidden="true">2:00 am</span>
        </a>
        <nav id="site-nav" className={open ? "is-open" : undefined} aria-label="Main">
          {links.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={close}
            >
              {label}
            </a>
          ))}
          <a href={resume} target="_blank" rel="noreferrer" onClick={close}>
            Resume
          </a>
        </nav>
        <button
          type="button"
          className="icon-button"
          aria-label="Switch between night and day"
          onClick={onTheme}
        >
          <Sun className="show-dark" size={20} aria-hidden="true" />
          <Moon className="show-light" size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="icon-button"
          aria-label={motion ? "Turn motion off" : "Turn motion on"}
          onClick={onMotion}
        >
          {motion ? <Pause size={20} aria-hidden="true" /> : <Play size={20} aria-hidden="true" />}
        </button>
        <button
          ref={menuButton}
          type="button"
          className="icon-button menu-button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="site-nav"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
