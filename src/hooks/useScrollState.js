import { useEffect, useState } from "react";

/**
 * One passive, rAF-throttled scroll listener for the whole app. The progress
 * bar, the sticky-header flag and the back-to-top button all read from it, so
 * we never stack several listeners that each force their own layout read.
 */
export const useScrollState = () => {
  const [state, setState] = useState({ progress: 0, scrolled: false, pastFold: false });

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const scrollTop = window.scrollY;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(scrollTop / scrollable, 1) : 0;

      setState((previous) => {
        const next = {
          progress,
          scrolled: scrollTop > 24,
          pastFold: scrollTop > 400,
        };
        // Progress drives a CSS transform; bail out only when nothing moved.
        if (
          Math.abs(previous.progress - next.progress) < 0.001 &&
          previous.scrolled === next.scrolled &&
          previous.pastFold === next.pastFold
        ) {
          return previous;
        }
        return next;
      });
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return state;
};

export default useScrollState;
