// Smooth scrolling, section reveals and pixel travel. Loaded on demand, and
// undone completely when motion is switched off.
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

const BLOCK = 44;

function createWipe(canvas) {
  const ctx = canvas.getContext("2d");
  const state = { cover: 0 };
  let blocks = [];

  const prepare = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const [cx, cy] = [canvas.width / 2, canvas.height / 2];
    const reach = Math.hypot(cx, cy);
    blocks = [];
    for (let y = 0; y < canvas.height; y += BLOCK) {
      for (let x = 0; x < canvas.width; x += BLOCK) {
        const distance = 1 - Math.hypot(x + BLOCK / 2 - cx, y + BLOCK / 2 - cy) / reach;
        blocks.push({ x, y, at: distance * 0.55 + Math.random() * 0.25 });
      }
    }
  };

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#050a26";
    blocks.forEach(({ x, y, at }) => {
      // Each block grows in four chunky steps rather than fading.
      const size = Math.ceil(gsap.utils.clamp(0, 1, (state.cover - at) / 0.2) * 4) / 4;
      if (!size) return;
      const inset = (BLOCK * (1 - size)) / 2;
      ctx.fillRect(x + inset, y + inset, BLOCK * size, BLOCK * size);
    });
  };

  return (whileCovered) => {
    gsap.killTweensOf(state);
    prepare();
    return gsap
      .timeline()
      .to(state, { cover: 1, duration: 0.5, ease: "none", onUpdate: draw })
      .add(whileCovered)
      .to(state, { cover: 0, duration: 0.6, ease: "none", onUpdate: draw }, "+=0.12");
  };
}

export async function startMotion({ wipeCanvas, onLayout, onArrive }) {
  await document.fonts.ready;
  const wipe = createWipe(wipeCanvas);
  let smoother;

  const context = gsap.context(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.3,
      effects: true,
    });

    gsap.utils.toArray(".scene-title").forEach((title) => {
      const split = SplitText.create(title, { type: "words,chars", mask: "words" });
      gsap.from(split.chars, {
        yPercent: 110,
        duration: 0.5,
        ease: "steps(6)",
        stagger: 0.035,
        scrollTrigger: { trigger: title, start: "top 85%", once: true },
        onComplete: () => split.revert(),
      });
    });

    // Panels open from a line, like a dialogue box in a game.
    gsap.utils.toArray(".panel").forEach((panel) => {
      gsap.fromTo(
        panel,
        { clipPath: "inset(48% -8px 48% -8px)" },
        {
          clipPath: "inset(-8px -8px -8px -8px)",
          duration: 0.65,
          ease: "steps(11)",
          clearProps: "clipPath",
          scrollTrigger: { trigger: panel, start: "top 88%", once: true },
        },
      );
    });

    ScrollTrigger.addEventListener("refresh", onLayout);
  });
  ScrollTrigger.refresh();

  // Find-in-page and similar browser jumps scroll the wrapper, which the
  // smoother does not follow. Hand that distance over to the real scroll.
  const wrapper = document.getElementById("smooth-wrapper");
  const adopt = () => {
    const by = wrapper.scrollTop;
    if (!by) return;
    wrapper.scrollTop = 0;
    // Measure from what is on screen: the smoother may still be catching up.
    smoother.scrollTop(by - gsap.getProperty(smoother.content(), "y"));
  };
  wrapper.addEventListener("scroll", adopt);

  if (window.location.hash) {
    const start = document.getElementById(window.location.hash.slice(1));
    if (start) smoother.scrollTop(smoother.offset(start, "top top"));
  }
  onArrive();

  return {
    travel(element, done) {
      wipe(() => {
        smoother.scrollTop(element.id === "home" ? 0 : smoother.offset(element, "top top"));
        ScrollTrigger.update();
        onArrive();
        done();
      });
    },
    leaveIntro(hide) {
      wipe(() => {
        hide();
        gsap.from(".hero-copy > *", {
          y: 40,
          autoAlpha: 0,
          duration: 0.5,
          ease: "steps(6)",
          stagger: 0.12,
          delay: 0.25,
          clearProps: "all",
        });
      });
    },
    stop() {
      wrapper.removeEventListener("scroll", adopt);
      ScrollTrigger.removeEventListener("refresh", onLayout);
      const top = window.scrollY;
      context.revert();
      window.scrollTo(0, top);
      onLayout();
    },
  };
}
