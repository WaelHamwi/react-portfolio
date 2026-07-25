import { useLanguage } from "../../i18n/useLanguage";
import { SECTIONS, SOCIALS } from "../../config/site";

const Footer = () => {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="flex">
      <ul className="flex">
        {SECTIONS.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`}>{t(section.key)}</a>
          </li>
        ))}
      </ul>

      <div className="footer-socials flex">
        {SOCIALS.map((social) => (
          <a
            key={social.key}
            href={social.href}
            className={`icon ${social.icon}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            title={social.label}
          />
        ))}
      </div>

      <p>
        © {year} {t("hero.name")} — {t("footer.rights")} {t("footer.builtWith")}
      </p>
    </footer>
  );
};

export default Footer;
