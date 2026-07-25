import { Suspense, lazy } from "react";
import PropTypes from "prop-types";
import useInViewOnce from "../../hooks/useInViewOnce";

const LottiePlayer = lazy(() => import("./LottiePlayer"));

/**
 * Mounts a Lottie animation only once its slot approaches the viewport, and
 * only ever as a lazy chunk. Decorative in every current use, so the wrapper is
 * aria-hidden and renders nothing at all until it is needed — the reserved box
 * comes from CSS, so nothing shifts when the player appears.
 *
 * `load` must be a module-scope thunk; an inline arrow would change identity
 * every render and re-trigger the fetch effect.
 */
const LazyLottie = ({ load, className, wrapperClassName, loop = true, eager = false }) => {
  const [ref, inView] = useInViewOnce({ rootMargin: eager ? "600px" : "200px" });

  return (
    <div ref={ref} className={wrapperClassName} aria-hidden="true">
      {inView && (
        <Suspense fallback={null}>
          <LottiePlayer load={load} className={className} loop={loop} />
        </Suspense>
      )}
    </div>
  );
};

LazyLottie.propTypes = {
  load: PropTypes.func.isRequired,
  className: PropTypes.string,
  wrapperClassName: PropTypes.string,
  loop: PropTypes.bool,
  eager: PropTypes.bool,
};

export default LazyLottie;
