// Ordered newest first. `id` must stay unique — it is used as the React key
// and for the zoom toggle, so duplicates break the filter animations.
export const myProjects = [
  {
    id: "quranic-project",
    projectTitle: "Quranic Project",
    description:
      "A comprehensive Quranic application built with Expo and React Native, featuring audio recitations, translations, search functionality, and bookmarking capabilities for an immersive Quran reading experience.",
    category: ["expo", "react-native", "react", "mobile", "quran"],
    imgPath: "./images/quranic-project.svg",
    iconGithub: "icon-github",
    githubLink: "https://github.com/WaelHamwi/Quran-Clinic",
    demo: "https://drive.google.com/file/d/15T4E4OCad7QuWabZQoKr1QydfSEyNpw8/view?usp=sharing",
  },
  {
    id: "one8-delivery",
    projectTitle: "One8 Delivery App",
    description:
      "A delivery and transportation platform built with Laravel and Vue.js, enabling users to send goods from stores to homes, track shipments in real-time, and request furniture or item moving services.",
    category: ["laravel", "vuejs", "delivery", "logistics"],
    imgPath: "./images/one8.png",
    demo: "https://one8-app.com/",
  },
  {
    id: "tkeys-ecommerce",
    projectTitle: "E-commerce (Tkeys)",
    description:
      "A solo full-stack e-commerce project demonstrating advanced features and modern web technologies",
    category: ["laravel", "Filament", "react", "nextjs", "SEO"],
    imgPath: "./images/Filament.png",
    iconLink: "http://nhz-it.com/",
    linkClass: "icon-link",
    demo: "https://drive.google.com/drive/u/0/folders/16mGploHguT80yalrDdS1QuVShfl6XiJa",
    note: "Code is not available for public.",
  },
  {
    id: "pos-system",
    projectTitle: "POS and E-Commerce Management System",
    description:
      "A POS and e-commerce system with an affiliate marketing module and customizable features, enabling product management and supporting business models for ATCC – Kuwait",
    category: ["laravel", "e-commerce", "affiliate marketing"],
    imgPath: "./images/pos.png",
    demo: "https://drive.google.com/file/d/1nOejjYnO80VHT_sKy1qpp0Y4u4S8iO97/view?usp=drive_link",
  },
  {
    id: "wordpress-automation",
    projectTitle: "Wordpress automation",
    description:
      "Automated WordPress solution with FormCraft integration for streamlined corporate account opening processes.",
    category: ["wordpress", "formCraft"],
    imgPath: "./images/merak.png",
    iconLink: "https://merak.capital/corporate-account-opening-agreement/",
    linkClass: "icon-link",
    demo: "https://drive.google.com/file/d/1G38wkwa2oFq9h93JryE2j5aQ48CFGDiR/view?usp=drive_link",
  },
  {
    id: "react-charts",
    projectTitle: "React Charts",
    description:
      "A lightweight React app for visualizing JSON data through dynamic and customizable charts. Perfect for quick data analysis and reporting.",
    category: ["javascript", "react"],
    imgPath: "./images/ReactReports.jpg",
    iconGithub: "icon-github",
    githubLink: "https://github.com/WaelHamwi/React-report",
    demo: "https://drive.google.com/drive/folders/10VgSNQT6gmBTp3WHSBE2c6czpJ2CsbO5",
  },
  {
    id: "weather-alert",
    projectTitle: "Premium Weather Alert Application",
    description:
      "Built featuring real-time weather updates via API integration and Stripe-powered subscription management with Laravel Cashier. Implemented background job processing for periodic weather checks, notification system.",
    category: ["javascript", "livewire", "Alpine.js", "laravel"],
    imgPath: "./images/weather.jpg",
    iconGithub: "icon-github",
    githubLink: "https://github.com/WaelHamwi/Weather-alert-app",
    demo: "https://drive.google.com/file/d/1dwy_u--rROOwNQD_Cnr90fBBqAdLT5O1/view?usp=drive_link",
  },
  {
    id: "realtime-chat",
    projectTitle: "Real-Time Chat Application",
    description:
      "Built a scalable real-time chat app with Node.js and Prisma for the backend, and React with Next.js for the frontend. It features live chat via WebSocket, providing a interactive user experience.",
    category: ["javascript", "websocket", "Nodejs", "react", "nextjs"],
    imgPath: "./images/realtime-chat.jpg",
    iconGithub: "icon-github",
    githubLink: "https://github.com/WaelHamwi/whatsapp-clone",
    demo: "https://drive.google.com/drive/folders/1krI1Lq0bfGapBiW1EaHMw4wbI9Q8t7SN?usp=drive_link",
  },
  {
    id: "modern-uiux",
    projectTitle: "Modern UI/UX Website",
    description:
      "Created a modern UI/UX website using Tailwind CSS and GSAP, featuring 3D images and animations. The project includes a GTR car gallery to showcase interactive elements and visual appeal.",
    category: ["tailwindcss", "gsap"],
    imgPath: "./images/modern-uiux.jpg",
    iconGithub: "icon-github",
    githubLink: "https://github.com/WaelHamwi/UI-UX-website",
    demo: "https://drive.google.com/file/d/15zIYTxMSINS3lke0eQFhcjex0AEqqDnd/view?usp=drive_link",
  },
  {
    id: "podcasting-platform",
    projectTitle: "Podcasting Platform",
    description:
      "A modern podcasting platform built with Sass, TypeScript, and Next.js. It converts text to audio using the Google Cloud Text-to-Speech API and generates dynamic thumbnails with the Unsplash.",
    category: ["sass", "typescript", "nextjs"],
    imgPath: "./images/podcasting.jpg",
    iconGithub: "icon-github",
    githubLink: "https://github.com/WaelHamwi/podcasting",
    demo: "https://drive.google.com/file/d/1ovXkOgbdsCFtYhDkGbTDXJolgcD8fRQy/view?usp=drive_link",
  },
  {
    id: "sales-management",
    projectTitle: "sales management system",
    description:
      "A robust sales management system built with Laravel and AJAX, featuring tools for efficient sales tracking and management.",
    category: ["laravel", "ajax"],
    imgPath: "./images/sales management.png",
    githubLink: "https://github.com/WaelHamwi/Sales-Management-System",
    iconGithub: "icon-github",
    demo: "https://drive.google.com/file/d/1nOejjYnO80VHT_sKy1qpp0Y4u4S8iO97/view?usp=drive_link",
  },
  {
    id: "ecommerce-laravel-react",
    projectTitle: "E-commerce",
    description:
      "An e-commerce platform developed using Laravel and React, designed for seamless online shopping experiences.",
    category: ["laravel", "react"],
    imgPath: "./images/E-commerce.png",
    iconGithub: "icon-github",
    githubLink: "https://github.com/WaelHamwi/E-commerce-laravel_react",
    demo: "https://drive.google.com/file/d/1ZHdWT4mchLcz_dxCQNb3a7g5KdEhlOd4/view?usp=drive_link",
  },
  {
    id: "wordpress-portfolio",
    projectTitle: "Wordpess Portfolio",
    description:
      "A personal portfolio website created with WordPress, Phlox, and Elementor showcasing various projects.",
    category: ["wordpress", "phlox", "elementor"],
    imgPath: "./images/wordpressPortfolio.jpg",
    iconGithub: "icon-github",
    githubLink: "https://github.com/WaelHamwi/Portfolio/tree/master",
  },
  {
    id: "ai-covid-app",
    projectTitle: "AI App",
    description:
      "An AI-powered application developed with Flask for COVID-19 detection and data analysis.",
    category: ["flusk", "ai"],
    imgPath: "./images/Covid-19 App.png",
    iconGithub: "icon-github",
    githubLink: "https://github.com/WaelHamwi/AI-App/tree/master",
    demo: "https://drive.google.com/file/d/1ptjlCNlWtZokim0l48FvAE1Tb8a3LwqJ/view?usp=drive_link",
  },
  {
    id: "turtle-game",
    projectTitle: "Turtle Game",
    description:
      "A JavaScript-based game featuring a turtle character, showcasing interactive gameplay and programming skills.",
    category: ["javascript"],
    imgPath: "./images/turtle.webp",
    iconGithub: "icon-github",
    githubLink: "https://github.com/WaelHamwi/Turtle-game/tree/master",
  },
  {
    id: "data-mining",
    projectTitle: "Data Mining",
    description:
      "A project implementing data mining techniques and the MVC pattern for efficient data analysis and retrieval.",
    category: ["dataMining"],
    imgPath: "./images/wde.png",
    iconGithub: "icon-github",
    githubLink: "https://github.com/WaelHamwi/Data-Mining-and-MVC-pattern",
  },
  {
    id: "web-engineering",
    projectTitle: "Web Engineering",
    description:
      "Navigation and presentation diagram for National Geographic website.",
    category: ["webEngineer"],
    imgPath: "./images/Navigation.jpg",
    iconGithub: "icon-github",
    githubLink: "https://github.com/WaelHamwi/web-engineering/tree/master",
  },
];

// Filter chips shown in the left rail. `value` is matched case-insensitively
// against each project's `category` array, so casing there does not matter.
export const projectFilters = [
  { label: "All", value: "all" },
  { label: "Laravel", value: "laravel" },
  { label: "React", value: "react" },
  { label: "React Native", value: "react-native" },
  { label: "Next.js", value: "nextjs" },
  { label: "TypeScript", value: "typescript" },
  { label: "Node.js", value: "nodejs" },
  { label: "JavaScript", value: "javascript" },
  { label: "Wordpress", value: "wordpress" },
  { label: "Filament", value: "filament" },
  { label: "Tailwind CSS", value: "tailwindcss" },
  { label: "Sass", value: "sass" },
  { label: "Ajax", value: "ajax" },
  { label: "SEO", value: "seo" },
  { label: "Web/AI", value: "ai" },
  { label: "Data Mining", value: "datamining" },
];

// Display names for the stack chips on each card. `category` values are the
// matching keys (lowercased) and are not always presentable on their own —
// "nextjs", "webEngineer", or the long-standing "flusk" typo. Anything absent
// here falls back to the raw value, so adding a category never breaks a card.
const TECH_LABELS = {
  ai: "AI",
  "affiliate marketing": "Affiliate Marketing",
  ajax: "Ajax",
  "alpine.js": "Alpine.js",
  datamining: "Data Mining",
  delivery: "Delivery",
  "e-commerce": "E-commerce",
  elementor: "Elementor",
  expo: "Expo",
  filament: "Filament",
  flusk: "Flask",
  formcraft: "FormCraft",
  gsap: "GSAP",
  javascript: "JavaScript",
  laravel: "Laravel",
  livewire: "Livewire",
  logistics: "Logistics",
  mobile: "Mobile",
  nextjs: "Next.js",
  nodejs: "Node.js",
  phlox: "Phlox",
  quran: "Quran",
  react: "React",
  "react-native": "React Native",
  sass: "Sass",
  seo: "SEO",
  tailwindcss: "Tailwind CSS",
  typescript: "TypeScript",
  vuejs: "Vue.js",
  webengineer: "Web Engineering",
  websocket: "WebSocket",
  wordpress: "WordPress",
};

export const techLabel = (value) => TECH_LABELS[value.toLowerCase()] ?? value;
