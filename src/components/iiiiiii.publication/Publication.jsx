import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { publications } from "./myPublication";
import { useLanguage } from "../../i18n/useLanguage";
import SectionHeading from "../common/SectionHeading";

const Publication = () => {
  const { t, tc, isRTL } = useLanguage();
  const [current, setCurrent] = useState(0);

  const next = useCallback(
    () => setCurrent((prev) => (prev === publications.length - 1 ? 0 : prev + 1)),
    []
  );

  const previous = useCallback(
    () => setCurrent((prev) => (prev === 0 ? publications.length - 1 : prev - 1)),
    []
  );

  // Arrow keys follow what the visitor sees, so in RTL "left" still means
  // "the slide on the left", which is the next one.
  const onKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      (isRTL ? previous : next)();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      (isRTL ? next : previous)();
    }
  };

  const publication = publications[current];
  const title = tc("publications", publication.image, "title", publication.title);
  const description = tc(
    "publications",
    publication.image,
    "description",
    publication.description
  );

  const counter = t("publications.counter")
    .replace("{current}", String(current + 1))
    .replace("{total}", String(publications.length));

  return (
    <section id="publications" aria-labelledby="publications-heading">
      <SectionHeading
        id="publications-heading"
        eyebrow={t("publications.eyebrow")}
        title={t("publications.heading")}
        lead={t("publications.lead")}
      />

      <div
        className="carousel-container"
        role="group"
        aria-roledescription="carousel"
        aria-label={t("publications.heading")}
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <AnimatePresence>
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="carousel-slide"
          >
            <div className="carousel-content">
              <img
                src={publication.image}
                alt={title}
                className="carousel-image"
                loading="lazy"
                decoding="async"
              />
              <h3 className="carousel-title">{title}</h3>
              <p className="carousel-description">{description}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* The buttons swap sides in RTL (see index.css), so the chevron is
            picked to keep pointing at the side it sits on. */}
        <button
          type="button"
          onClick={previous}
          className="carousel-button prev-button"
          aria-label={t("publications.previous")}
        >
          {isRTL ? <>&gt;</> : <>&lt;</>}
        </button>
        <button
          type="button"
          onClick={next}
          className="carousel-button next-button"
          aria-label={t("publications.next")}
        >
          {isRTL ? <>&lt;</> : <>&gt;</>}
        </button>
      </div>

      <div className="carousel-nav">
        <p className="carousel-counter" role="status" aria-live="polite">
          {counter}
        </p>
        <div className="carousel-dots flex">
          {publications.map((item, index) => (
            <button
              key={item.image}
              type="button"
              className={`carousel-dot ${index === current ? "is-active" : ""}`}
              onClick={() => setCurrent(index)}
              aria-label={t("publications.goTo").replace("{index}", String(index + 1))}
              aria-current={index === current ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publication;
