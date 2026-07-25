import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

// Reactive, so someone who flips the OS setting mid-visit gets the calm version
// without reloading.
export const usePrefersReducedMotion = () => {
  const [prefersReduced, setPrefersReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia(QUERY).matches
  );

  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const onChange = (event) => setPrefersReduced(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return prefersReduced;
};

export default usePrefersReducedMotion;
