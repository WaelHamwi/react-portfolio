import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import useInViewOnce from "../../hooks/useInViewOnce";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion";

const easeOut = (t) => 1 - Math.pow(1 - t, 3);

/**
 * Counts from 0 to `value` the first time it scrolls into view. Driven by rAF
 * timestamps rather than a fixed-step interval, so the duration holds on slow
 * frames instead of stretching out.
 */
const CountUp = ({ value, duration = 1400, className }) => {
  const prefersReduced = usePrefersReducedMotion();
  const [ref, inView] = useInViewOnce({ rootMargin: "0px" });
  const [display, setDisplay] = useState(prefersReduced ? value : 0);
  const frameRef = useRef(0);

  useEffect(() => {
    if (!inView || prefersReduced) {
      if (prefersReduced) setDisplay(value);
      return undefined;
    }

    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(easeOut(progress) * value));
      if (progress < 1) frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [inView, prefersReduced, value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
};

CountUp.propTypes = {
  value: PropTypes.number.isRequired,
  duration: PropTypes.number,
  className: PropTypes.string,
};

export default CountUp;
