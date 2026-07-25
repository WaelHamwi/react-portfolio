import { Suspense, lazy, useEffect } from "react";
import Header from "./components/i.header/Header";
import HeroSection from "./components/ii.heroSection/HeroSection";
import { useLanguage } from "./i18n/useLanguage";
import Scene3D from "./effects3d/Scene3D";
import useTilt3D from "./effects3d/useTilt3D";
import useScrollState from "./hooks/useScrollState";

// Everything below the fold is split out of the entry bundle. The hero and the
// header are the only things needed for first paint.
const loaders = [
  () => import("./components/iii.mainContent/MainContent"),
  () => import("./components/iiii.skills/Skills"),
  () => import("./components/iiiii.education/Education"),
  () => import("./components/iiiiiii.publication/Publication"),
  () => import("./components/iiiiiiii.contact/Contact"),
  () => import("./components/iiiiiiiii.footer/Footer"),
];

const [
  MainContent,
  Skills,
  Education,
  Publication,
  Contact,
  Footer,
] = loaders.map((load) => lazy(load));

// Reserves vertical space while a chunk arrives, so the scroll position does
// not jump as sections resolve.
const SectionFallback = () => <div className="section-fallback" aria-hidden="true" />;

function App() {
  const { t } = useLanguage();
  // One delegated pointer listener for the card tilt; no-ops on touch devices
  // and under prefers-reduced-motion.
  useTilt3D();
  const { progress, scrolled, pastFold } = useScrollState();

  // Warm the below-the-fold chunks once the browser is idle. They stay out of
  // the critical path, but a nav anchor clicked a second after load still finds
  // its target section mounted. Module caching makes the repeat import free.
  useEffect(() => {
    const prefetch = () => loaders.forEach((load) => load());
    const schedule = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 1200));
    const cancel = window.cancelIdleCallback ?? clearTimeout;
    const handle = schedule(prefetch, { timeout: 2500 });
    return () => cancel(handle);
  }, []);

  return (
    <>
      {/* First tab stop on the page — lets keyboard users jump the nav. */}
      <a className="skip-link" href="#main-content">
        {t("header.skipToContent")}
      </a>

      {/* Transform-only, so it animates on the compositor. */}
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <div className="container" id="scroll-up">
        <Scene3D />
        <Header scrolled={scrolled} />

        <div id="main-content">
          <HeroSection />
          <div className="divider" />

          <Suspense fallback={<SectionFallback />}>
            <MainContent />
            <div className="divider" />
            <Skills />
            <div className="divider" />
            <Education />
            <div className="divider" />
            <Publication />
            <div className="divider" />
            <Contact />
            <div className="divider" />
            <Footer />
          </Suspense>
        </div>

        {/* Was a <button> nested in an <a> — invalid, and it stayed clickable
            while invisible. Now one real button that leaves the tab order
            entirely until the visitor is past the fold. */}
        <button
          type="button"
          className={`scroll-up icon-arrow-up ${pastFold ? "is-visible" : ""}`}
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "auto"
                : "smooth",
            })
          }
          aria-label={t("common.scrollUp")}
          tabIndex={pastFold ? 0 : -1}
        />
      </div>
    </>
  );
}

export default App;
