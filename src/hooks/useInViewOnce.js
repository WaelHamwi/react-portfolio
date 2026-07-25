import { useEffect, useRef, useState } from "react";

// Fires once when the element first comes near the viewport, then stops
// observing. Used to defer mounting expensive subtrees — the Lottie players and
// the Google Maps iframe — until they can actually be seen.
export const useInViewOnce = ({ rootMargin = "200px" } = {}) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || inView) return undefined;

    // Without IntersectionObserver, show everything rather than nothing.
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [inView, rootMargin]);

  return [ref, inView];
};

export default useInViewOnce;
