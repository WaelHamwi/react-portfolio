import { useEffect } from "react";

// Elements that respond to the pointer. Both already exist in the markup,
// which is why this hook needs no changes to any component that renders them.
const SELECTOR = ".card, .skill-card";

// Peak rotation at the corners, in degrees. Past ~10 the perspective
// distortion starts reading as a glitch rather than as depth.
const MAX_TILT = 9;

const TRACKED = ["--d3-rx", "--d3-ry", "--d3-gx", "--d3-gy"];

/**
 * Gives cards a cursor-tracked 3D tilt plus a specular highlight.
 *
 * Cost control, in order of how much each one saves:
 *
 *  - One delegated `pointerover` listener for the entire document. The
 *    per-pixel `pointermove` handler is bound to a single card only while
 *    the cursor is inside it, and unbound on the way out.
 *  - Moves are coalesced into one `requestAnimationFrame` callback, so a
 *    mouse reporting at 1000Hz still only produces one write per frame.
 *  - The card's box is measured once on entry and re-measured on
 *    scroll/resize, never inside the move handler — so the hot path does
 *    no layout reads at all and cannot thrash.
 *  - The handler writes custom properties that feed a `transform`, which
 *    keeps the work on the compositor: no layout, no paint.
 *
 * Bails out entirely on touch devices and under `prefers-reduced-motion`,
 * in which case the cards keep the plain CSS hover they have always had.
 */
export default function useTilt3D() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    let card = null; // card currently under the pointer
    let box = null; // its cached bounding rect
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const render = () => {
      frame = 0;
      if (!card || !box) return;

      // Normalised position within the card, 0..1 on each axis.
      const x = (pointerX - box.left) / box.width;
      const y = (pointerY - box.top) / box.height;

      // Vertical cursor movement rotates around X, horizontal around Y;
      // the X sign is flipped so the card leans toward the cursor.
      card.style.setProperty("--d3-rx", `${(0.5 - y) * 2 * MAX_TILT}deg`);
      card.style.setProperty("--d3-ry", `${(x - 0.5) * 2 * MAX_TILT}deg`);
      card.style.setProperty("--d3-gx", `${x * box.width}px`);
      card.style.setProperty("--d3-gy", `${y * box.height}px`);
    };

    const onMove = (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!frame) frame = requestAnimationFrame(render);
    };

    const release = () => {
      if (!card) return;
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", release);
      card.classList.remove("is-tilting");
      // Clearing the properties hands the card back to its CSS resting
      // state, and the restored transition eases it flat again.
      TRACKED.forEach((prop) => card.style.removeProperty(prop));
      card = null;
      box = null;
    };

    const onOver = (e) => {
      const next = e.target instanceof Element ? e.target.closest(SELECTOR) : null;
      if (!next || next === card) return;

      release();
      card = next;
      box = next.getBoundingClientRect();
      next.classList.add("is-tilting");
      next.addEventListener("pointermove", onMove);
      next.addEventListener("pointerleave", release);
    };

    // The cached rect goes stale if the page moves under a held cursor.
    const remeasure = () => {
      if (card) box = card.getBoundingClientRect();
    };

    document.addEventListener("pointerover", onOver);
    window.addEventListener("scroll", remeasure, { passive: true });
    window.addEventListener("resize", remeasure);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      release();
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("scroll", remeasure);
      window.removeEventListener("resize", remeasure);
    };
  }, []);
}
