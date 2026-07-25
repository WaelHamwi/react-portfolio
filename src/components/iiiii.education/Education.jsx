import { educationData } from "./myEducation";
import { useLanguage } from "../../i18n/useLanguage";
import SectionHeading from "../common/SectionHeading";

const Education = () => {
  const { t, tc } = useLanguage();

  return (
    <section className="timeline" id="education" aria-labelledby="education-heading">
      <SectionHeading
        id="education-heading"
        eyebrow={t("education.eyebrow")}
        title={t("education.heading")}
        lead={t("education.lead")}
      />

      {/* The cards get their own wrapper so the dashed centre rail (drawn as
          .timeline-track::before) spans the card stack and nothing else, and so
          the :nth-child parity that drives the alternating sides and the accent
          colours counts the cards from 1 rather than from the heading. */}
      <div className="timeline-track">
        {educationData.map((item) => (
          <div className="education-card" key={item.title}>
            <div className="card-body">
              {/* The title is a year range — identical in both languages. */}
              <h3 className="card-title">{item.title}</h3>
              <p className="card-detail">
                {tc("education", item.title, "detail", item.detail)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
