import { useForm, ValidationError } from "@formspree/react";
import { useLanguage } from "../../i18n/useLanguage";
import { SITE } from "../../config/site";
import SectionHeading from "../common/SectionHeading";
import LazyLottie from "../common/LazyLottie";
import useInViewOnce from "../../hooks/useInViewOnce";

// Module scope so LazyLottie's fetch effect has a stable dependency.
const loadSuccessAnimation = () => import("../../animation/Animation - 1717575872491.json");
const loadContactAnimation = () => import("../../animation/Animation - 1717580538024.json");

const Contact = () => {
  const { t } = useLanguage();
  const [state, handleSubmit] = useForm("mrgnwowe");
  // The Maps embed pulls ~700 KB of third-party JS. Keep it out of the page
  // until someone actually scrolls to it.
  const [mapRef, mapInView] = useInViewOnce({ rootMargin: "300px" });

  return (
    <section className="contact-me" id="contact-me" aria-labelledby="contact-heading">
      <SectionHeading
        id="contact-heading"
        eyebrow={t("contact.eyebrow")}
        title={t("contact.title")}
        lead={t("contact.subtitle")}
      />

      <div className="flex contact-me-sections">
        <form onSubmit={handleSubmit}>
          <div className="flex">
            <label htmlFor="name">{t("contact.nameLabel")}</label>
            <input type="text" name="name" id="name" autoComplete="name" />
            <ValidationError prefix="Name" field="name" errors={state.errors} />
          </div>

          <div className="flex">
            <label htmlFor="email">{t("contact.emailLabel")}</label>
            <input required type="email" name="email" id="email" autoComplete="email" />
            <ValidationError prefix="Email" field="email" errors={state.errors} />
          </div>

          <div className="message-part flex">
            <label htmlFor="message">{t("contact.messageLabel")}</label>
            <textarea required name="message" id="message" rows="5"></textarea>
            <ValidationError prefix="Message" field="message" errors={state.errors} />
          </div>

          <button type="submit" disabled={state.submitting} className="submit">
            {state.submitting ? t("contact.submitting") : t("contact.submit")}
          </button>

          {/* A form is a hurdle for some people; give them the address too. */}
          <a className="contact-direct" href={`mailto:${SITE.email}`}>
            <span className="icon-envelope-open" aria-hidden="true" />
            {t("contact.emailDirect")}
          </a>

          {state.succeeded && (
            <div className="success-message" role="status">
              <LazyLottie
                load={loadSuccessAnimation}
                wrapperClassName="Lottie"
                loop={false}
              />
              <h3>{t("contact.success")}</h3>
              <p>{t("contact.successDetail")}</p>
            </div>
          )}
        </form>

        <LazyLottie
          load={loadContactAnimation}
          wrapperClassName="animated"
          className="contactMe-animation"
        />
      </div>

      <div className="map" ref={mapRef}>
        {mapInView && (
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d448181.163742937!2d31.660340513491988!3d30.140785465298695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDU1JzE3LjYiTiAzMcKwNzAnNDguNCJF!5e0!3m2!1sen!2sus!4v1639491521817!5m2!1sen!2sus"
            title={t("contact.mapTitle")}
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        )}
      </div>
    </section>
  );
};

export default Contact;
