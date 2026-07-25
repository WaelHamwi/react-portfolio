import PropTypes from "prop-types";
import { motion } from "framer-motion";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion";

const OFFSETS = {
  up: { y: 28, x: 0 },
  down: { y: -28, x: 0 },
  left: { y: 0, x: 28 },
  right: { y: 0, x: -28 },
  none: { y: 0, x: 0 },
};

/**
 * Scroll-triggered entrance. `once` stops it replaying on every pass, and
 * reduced-motion visitors get the final state immediately with no transform at
 * all — we render a plain element rather than a motion one so nothing animates.
 */
const Reveal = ({
  children,
  as = "div",
  direction = "up",
  delay = 0,
  duration = 0.55,
  amount = 0.2,
  className,
  ...rest
}) => {
  const prefersReduced = usePrefersReducedMotion();
  const offset = OFFSETS[direction] ?? OFFSETS.up;

  if (prefersReduced) {
    const Static = as;
    return (
      <Static className={className} {...rest}>
        {children}
      </Static>
    );
  }

  const Component = motion[as] ?? motion.div;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Component>
  );
};

Reveal.propTypes = {
  children: PropTypes.node,
  as: PropTypes.string,
  direction: PropTypes.oneOf(["up", "down", "left", "right", "none"]),
  delay: PropTypes.number,
  duration: PropTypes.number,
  amount: PropTypes.number,
  className: PropTypes.string,
};

export default Reveal;
