import { useEffect, useState } from "react";

/**
 * Scroll-spy for the nav. Picks the *most visible* section rather than the
 * first one to intersect — otherwise a short section wedged between two tall
 * ones never wins and the nav highlight skips straight over it.
 *
 * Most sections are lazy-loaded, so they are not in the DOM on first run. A
 * MutationObserver picks each one up as its chunk resolves; without it the spy
 * would latch onto the hero forever.
 *
 * `ids` must be referentially stable (hoist it out of the component).
 */
export const useActiveSection = (ids) => {
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    const ratios = new Map();
    const observed = new Set();

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let best = null;
        let bestRatio = 0;
        ratios.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            best = id;
          }
        });

        if (best) setActiveId(best);
      },
      {
        // Discount the strip sitting behind the sticky header.
        rootMargin: "-96px 0px -40% 0px",
        threshold: [0, 0.15, 0.3, 0.5, 0.75, 1],
      }
    );

    const attach = () => {
      ids.forEach((id) => {
        if (observed.has(id)) return;
        const element = document.getElementById(id);
        if (!element) return;
        intersectionObserver.observe(element);
        observed.add(id);
      });
      return observed.size === ids.length;
    };

    // Already complete on a warm cache — skip the mutation watching entirely.
    if (attach()) {
      return () => intersectionObserver.disconnect();
    }

    const mutationObserver = new MutationObserver(() => {
      if (attach()) mutationObserver.disconnect();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      intersectionObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [ids]);

  return activeId;
};

export default useActiveSection;
