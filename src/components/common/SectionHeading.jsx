import PropTypes from "prop-types";
import Reveal from "./Reveal";

/**
 * The one heading shape every section uses: a small accented eyebrow, the
 * title, and an optional lead paragraph. Keeping it in a single component is
 * what makes six independently written sections read as one designed page.
 *
 * Always renders an <h2> — the page has exactly one <h1> (the name, in the
 * hero), which is what search engines and screen-reader landmarks expect.
 */
const SectionHeading = ({ eyebrow, title, lead, id, align = "center" }) => (
  <Reveal className={`section-heading section-heading--${align}`}>
    {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
    <h2 className="section-title" id={id}>
      {title}
    </h2>
    {lead && <p className="section-lead">{lead}</p>}
  </Reveal>
);

SectionHeading.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string.isRequired,
  lead: PropTypes.string,
  id: PropTypes.string,
  align: PropTypes.oneOf(["center", "start"]),
};

export default SectionHeading;
