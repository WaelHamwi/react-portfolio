import { useCallback, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "../../i18n/useLanguage";
import { SECTIONS } from "../../config/site";
import useActiveSection from "../../hooks/useActiveSection";

// Hoisted so the identity is stable across renders — useActiveSection keys its
// effect on this array.
const SECTION_IDS = SECTIONS.map((section) => section.id);

const readStoredMode = () => {
  try {
    return localStorage.getItem("currentMode") ?? "dark";
  } catch {
    // Private mode / disabled storage.
    return "dark";
  }
};

const Header = ({ scrolled = false }) => {
  const { t } = useLanguage();
  const [showModal, setShowModal] = useState(false);
  const [mode, setMode] = useState(readStoredMode);
  const activeId = useActiveSection(SECTION_IDS);
  const closeButtonRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const isDark = mode === "dark";
    document.body.classList.toggle("dark", isDark);
    document.body.classList.toggle("light", !isDark);
    // Keeps form controls and scrollbars in the matching UA theme.
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";

    try {
      localStorage.setItem("currentMode", mode);
    } catch {
      // Persisting is a nicety; the toggle still works this session.
    }
  }, [mode]);

  const closeModal = useCallback(() => {
    setShowModal(false);
    // Send focus back to the trigger instead of dumping the caret at the top
    // of the document.
    menuButtonRef.current?.focus();
  }, []);

  // While the sheet is open: lock the page behind it, close on Escape, and move
  // focus inside so the first Tab lands on a menu item.
  useEffect(() => {
    if (!showModal) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [showModal, closeModal]);

  const modeLabel = t(mode === "dark" ? "header.switchToLight" : "header.switchToDark");

  return (
    <header className={`flex site-header ${scrolled ? "is-scrolled" : ""}`}>
      <button
        ref={menuButtonRef}
        type="button"
        onClick={() => setShowModal(true)}
        className="show-menu icon-menu flex"
        aria-label={t("header.openMenu")}
        aria-expanded={showModal}
        aria-controls="mobile-nav"
      />

      <nav aria-label="Primary">
        <ul className="flex">
          {SECTIONS.map((section) => {
            const isActive = activeId === section.id;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className={isActive ? "is-active" : undefined}
                  aria-current={isActive ? "true" : undefined}
                >
                  {t(section.key)}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="nav-indicator"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="header-actions flex">
        <LanguageToggle />
        <button
          type="button"
          onClick={() => setMode((current) => (current === "dark" ? "light" : "dark"))}
          className="toggle-mode flex"
          aria-label={modeLabel}
          title={modeLabel}
          aria-pressed={mode === "dark"}
        >
          <span className={mode === "dark" ? "icon-moon-o" : "icon-sun"} aria-hidden="true" />
        </button>
      </div>

      {showModal && (
        <div
          className="fixed"
          role="dialog"
          aria-modal="true"
          aria-label={t("header.openMenu")}
          onClick={(event) => {
            // Backdrop only — clicks inside the sheet bubble up from the <ul>.
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <ul className="modal" id="mobile-nav">
            <li>
              <button
                ref={closeButtonRef}
                type="button"
                className="icon-cross"
                onClick={closeModal}
                aria-label={t("header.closeMenu")}
              />
            </li>
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} onClick={closeModal}>
                  {t(section.key)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

Header.propTypes = {
  scrolled: PropTypes.bool,
};

export default Header;
