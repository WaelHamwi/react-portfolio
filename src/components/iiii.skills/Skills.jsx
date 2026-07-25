import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { skills } from "./mySkills";
import { useLanguage } from "../../i18n/useLanguage";
import TechCube from "../../effects3d/TechCube";
import SectionHeading from "../common/SectionHeading";

const Skills = () => {
  const { t, tc } = useLanguage();
  const [query, setQuery] = useState("");

  // 28 cards is a lot to scan. Match on the name and the description so
  // searching "neural" or "server" also finds the right card.
  const visibleSkills = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return skills;
    return skills.filter(
      (skill) =>
        skill.name.toLowerCase().includes(needle) ||
        skill.info.toLowerCase().includes(needle)
    );
  }, [query]);

  return (
    <section className="skill-section" id="skills" aria-labelledby="skills-heading">
      <TechCube />

      <SectionHeading
        id="skills-heading"
        eyebrow={t("skills.eyebrow")}
        title={t("skills.heading")}
        lead={t("skills.lead")}
      />

      <div className="skills-search">
        <label className="visually-hidden" htmlFor="skills-search-input">
          {t("skills.searchLabel")}
        </label>
        {/* Inline rather than an `icon-*` class — the icomoon set shipped in
            public/style.css has no search glyph. */}
        <svg
          className="skills-search-icon"
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          id="skills-search-input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("skills.searchPlaceholder")}
        />
      </div>

      {visibleSkills.length === 0 ? (
        <p className="empty-state" role="status">
          {t("skills.empty")}
        </p>
      ) : (
        <div className="skills-container">
          {visibleSkills.map((skill) => (
            <div className="skill-card" key={skill.name}>
              <img
                src={skill.imgSrc}
                className="skill-img"
                alt=""
                loading="lazy"
                decoding="async"
              />
              <div className="skill-level">
                <FontAwesomeIcon icon={skill.icon} />
              </div>
              {/* Technology names are proper nouns — kept as-is in both
                  languages; only the description is translated. */}
              <h3 className="skill-name">{skill.name}</h3>
              <p className="skill-info">{tc("skills", skill.name, "info", skill.info)}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Skills;
