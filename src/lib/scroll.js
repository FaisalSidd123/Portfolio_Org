import Lenis from "lenis";

// Single Lenis instance shared by the whole app.
let lenis = null;
let locked = false;

export function initSmoothScroll() {
  if (lenis) return lenis;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return null;

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    autoRaf: true,
  });
  if (locked) lenis.stop();
  return lenis;
}

export function destroySmoothScroll() {
  lenis?.destroy();
  lenis = null;
}

/** Smoothly scroll to a selector like "#work" (or to the top with "#top"). */
export function scrollToTarget(href) {
  const target = href === "#top" ? 0 : document.querySelector(href);
  if (target === null) return;
  if (lenis) {
    lenis.scrollTo(target, { offset: href === "#top" ? 0 : -72, duration: 1.4 });
  } else if (target === 0) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

/** Pause page scrolling (e.g. while a modal is open). */
export function lockScroll(lock) {
  locked = lock;
  if (lenis) {
    if (lock) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = lock ? "hidden" : "";
}
