// Single source of truth for identity, links and headline numbers. Anything a
// recruiter reads twice (hero, footer, contact) pulls from here, so the page
// can never contradict itself.
export const SITE = {
  url: "https://react-portfolio-d53ab.web.app",
  email: "core-click@hotmail.com",
  resume: "/myResume.pdf",
  resumeFileName: "Wael_Abdulsalam_Hamwi_CV.pdf",
  // 384px square, for the 112px hero portrait. The 1200px `wael-hamwi.jpg`
  // next to it is the social card and is referenced from index.html only —
  // see scripts/build-portrait.mjs.
  avatar: "/images/wael-hamwi-avatar.jpg",
};

export const SOCIALS = [
  {
    key: "github",
    label: "GitHub",
    href: "https://github.com/WaelHamwi?tab=repositories",
    icon: "icon-github",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/wael-hamwi-660499223/",
    icon: "icon-linkedin",
  },
  {
    key: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/wael_hamwi_/",
    icon: "icon-instagram",
  },
  {
    key: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100025933565494",
    icon: "icon-facebook",
  },
];

// `value` is what the counter animates to; `suffix` renders verbatim after it
// so the "+" never gets swept into the count-up.
export const STATS = [
  { key: "experience", value: 6, suffix: "+" },
  { key: "projects", value: 18, suffix: "+" },
  { key: "technologies", value: 28, suffix: "+" },
  { key: "publications", value: 2, suffix: "" },
];

// Document order. The nav, the mobile sheet, the footer and the scroll-spy all
// read this one array.
export const SECTIONS = [
  { id: "hero", key: "nav.about" },
  { id: "projects", key: "nav.projects" },
  { id: "skills", key: "nav.skills" },
  { id: "education", key: "nav.education" },
  { id: "publications", key: "nav.publications" },
  { id: "contact-me", key: "nav.contact" },
];
