import { useLanguage } from "../../i18n/useLanguage";
import { LANGUAGE_META } from "../../i18n/translations";

// Segmented EN / ع pill. The track stays LTR in both directions so the two
// options never swap places under the visitor — only the thumb moves.
const LanguageToggle = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const isArabic = language === "ar";
  const label = t(isArabic ? "header.switchToEnglish" : "header.switchToArabic");

  return (
    <button
      type="button"
      className="lang-toggle flex"
      data-language={language}
      onClick={toggleLanguage}
      aria-label={label}
      title={label}
    >
      <span className="lang-toggle-thumb" aria-hidden="true" />
      <span className={`lang-toggle-option ${isArabic ? "" : "is-active"}`}>
        {LANGUAGE_META.en.code}
      </span>
      <span className={`lang-toggle-option ${isArabic ? "is-active" : ""}`}>
        {LANGUAGE_META.ar.code}
      </span>
    </button>
  );
};

export default LanguageToggle;
