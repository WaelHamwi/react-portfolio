import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import Lottie from "lottie-react";

/**
 * Isolated so that `lottie-react` (and lottie-web behind it) only ever arrives
 * through this module's lazy chunk, never through the entry bundle.
 *
 * `load` is a `() => import(...)` thunk for the animation JSON, which keeps the
 * 292 KB hero animation out of the initial download too.
 */
const LottiePlayer = ({ load, className, loop = true }) => {
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    let alive = true;
    load().then((module) => {
      if (alive) setAnimationData(module.default ?? module);
    });
    return () => {
      alive = false;
    };
  }, [load]);

  if (!animationData) return null;

  return <Lottie animationData={animationData} className={className} loop={loop} />;
};

LottiePlayer.propTypes = {
  load: PropTypes.func.isRequired,
  className: PropTypes.string,
  loop: PropTypes.bool,
};

export default LottiePlayer;
