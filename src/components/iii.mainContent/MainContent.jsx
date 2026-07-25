import { useMemo, useState } from "react";
import { myProjects, projectFilters, techLabel } from "./myProjects";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "../../i18n/useLanguage";
import SectionHeading from "../common/SectionHeading";

const matchesCategory = (project, value) =>
  project.category.some((c) => c.toLowerCase() === value);

const MainContent = () => {
  const { t, tc } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");
  const [zoomedId, setZoomedId] = useState(null);

  // Only keep chips that actually match something, so no filter can ever
  // render an empty board.
  const filters = useMemo(
    () =>
      projectFilters.filter(
        (f) => f.value === "all" || myProjects.some((p) => matchesCategory(p, f.value))
      ),
    []
  );

  const filteredProjects = useMemo(
    () =>
      activeFilter === "all"
        ? myProjects
        : myProjects.filter((p) => matchesCategory(p, activeFilter)),
    [activeFilter]
  );

  const selectFilter = (value) => {
    setActiveFilter(value);
    setZoomedId(null);
  };

  const toggleZoom = (id) => setZoomedId((current) => (current === id ? null : id));

  const countLabel = t("projects.showing")
    .replace("{count}", String(filteredProjects.length))
    .replace("{total}", String(myProjects.length));

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <SectionHeading
        id="projects-heading"
        eyebrow={t("projects.eyebrow")}
        title={t("projects.heading")}
        lead={t("projects.lead")}
      />

      <main className="flex">
        <section className="left-main flex" aria-label={t("projects.heading")}>
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              className={activeFilter === filter.value ? "active" : undefined}
              onClick={() => selectFilter(filter.value)}
              aria-pressed={activeFilter === filter.value}
            >
              {/* Tech names stay untranslated — only the descriptive chips
                  ("All", "Web/AI", …) have entries under projects.filters. */}
              {t(`projects.filters.${filter.value}`, filter.label)}
            </button>
          ))}
        </section>

        <section className="right-main flex">
          {/* Announced on filter change so screen-reader users hear the board
              update; visually it doubles as a quiet result count. */}
          <p className="projects-count" role="status" aria-live="polite">
            {countLabel}
          </p>

          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isZoomed = zoomedId === project.id;
              const title = tc(
                "projects",
                project.id,
                "projectTitle",
                project.projectTitle
              );
              const description = tc(
                "projects",
                project.id,
                "description",
                project.description
              );
              const note = tc("projects", project.id, "note", project.note);

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -24, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="card-wrapper"
                >
                  <div
                    className={`card ${isZoomed ? "zoomed" : ""}`}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isZoomed}
                    onClick={() => toggleZoom(project.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleZoom(project.id);
                      }
                    }}
                  >
                    <div className="card-media">
                      <img src={project.imgPath} alt={title} loading="lazy" decoding="async" />
                    </div>

                    <div className="box">
                      <h3 className="title">{title}</h3>
                      <p className="subtitle">{description}</p>
                      {note && <p className="note">{note}</p>}

                      {/* The stack is the first thing a technical recruiter
                          looks for, and it was only in the data until now. */}
                      <ul className="tech-chips flex" aria-label="Tech stack">
                        {project.category.map((tech) => (
                          <li className="tech-chip" key={tech}>
                            {techLabel(tech)}
                          </li>
                        ))}
                      </ul>

                      <div className="flex card-icons">
                        <div className="flex first-icons">
                          {project.iconLink && (
                            <a
                              href={project.iconLink}
                              className={project.linkClass || "icon-link"}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${title} — ${t("projects.liveSite")}`}
                              onClick={(e) => e.stopPropagation()}
                            ></a>
                          )}
                          {project.githubLink && (
                            <a
                              href={project.githubLink}
                              className={project.iconGithub || "icon-github"}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${title} — ${t("projects.sourceCode")}`}
                              onClick={(e) => e.stopPropagation()}
                            ></a>
                          )}
                        </div>

                        {project.demo && (
                          <a
                            className="demo flex"
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${title} — ${t("projects.demo")}`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            {t("projects.demo")}
                            <span className="icon-arrow-right"></span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </section>
      </main>
    </section>
  );
};

export default MainContent;
