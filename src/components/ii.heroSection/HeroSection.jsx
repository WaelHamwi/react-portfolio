import { motion } from "framer-motion";
import { useLanguage } from "../../i18n/useLanguage";
import { SITE, SOCIALS, STATS } from "../../config/site";
import CountUp from "../common/CountUp";
import LazyLottie from "../common/LazyLottie";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion";

// Module scope: a stable identity, so LazyLottie's fetch effect runs once.
const loadHeroAnimation = () => import("../../animation/Animation - 1717582670226.json");

// Shared by both branches of the reduced-motion check below. The portrait is
// the LCP element and is preloaded in index.html, so it is never lazy.
const avatarProps = {
  src: SITE.avatar,
  className: "avatar",
  width: "112",
  height: "112",
  fetchpriority: "high",
  decoding: "async",
};

const HeroSection = () => {
  const { t } = useLanguage();
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section id="hero" className="heroSection flex">
      <div className="left-hero-section">
        <div className="avatar-section flex">
          {/* Reduced motion gets a plain <img>: `animate={false}` is not a
              valid framer-motion target, so the branch has to be on the
              element, not the props. */}
          {prefersReduced ? (
            <img {...avatarProps} alt={t("hero.avatarAlt")} />
          ) : (
            <motion.img
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ damping: 10, type: "spring", stiffness: 100 }}
              {...avatarProps}
              alt={t("hero.avatarAlt")}
            />
          )}
          <div className="icon-verified_user" title={t("hero.verified")} />
        </div>

        {/* Availability first: it is the one line a recruiter scans for. */}
        <p className="hero-badge">
          <span className="hero-badge-dot" aria-hidden="true" />
          {t("hero.eyebrow")}
        </p>

        {/* The page's only <h1>, and it carries the name — previously the name
            appeared nowhere in the body, only in <title>. */}
        <h1 className="hero-name">
          <span className="hero-greeting">{t("hero.greeting")}</span>
          <span className="hero-name-text">{t("hero.name")}</span>
        </h1>

        <p className="title hero-role">{t("hero.title")}</p>
        <p className="subtitle">{t("hero.subtitle")}</p>

        <div className="social-icons flex">
          {SOCIALS.map((social) => (
            <a
              key={social.key}
              href={social.href}
              className={`icon ${social.icon}`}
              target="_blank"
              rel="noopener noreferrer"
              /* These are empty <a> elements styled by an icon font — without a
                 label a screen reader announces only "link". */
              aria-label={social.label}
              title={social.label}
            />
          ))}

          <a
            href={SITE.resume}
            className="btn-download"
            download={SITE.resumeFileName}
          >
            {t("hero.downloadCv")}
          </a>

          <a href="#contact-me" className="btn-ghost">
            {t("hero.getInTouch")}
          </a>
        </div>

        <dl className="hero-stats">
          {STATS.map((stat) => (
            <div className="hero-stat" key={stat.key}>
              <dt className="hero-stat-value">
                <CountUp value={stat.value} />
                {stat.suffix}
              </dt>
              <dd className="hero-stat-label">{t(`stats.${stat.key}`)}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="right-hero-section">
        <LazyLottie
          load={loadHeroAnimation}
          wrapperClassName="animated"
          className="webDeveloper-animation"
          eager
        />
      </div>
    </section>
  );
};

export default HeroSection;
