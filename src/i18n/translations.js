// Static UI copy. Every key must exist in both `en` and `ar` — `useLanguage().t`
// falls back to the English string when an Arabic key is missing, so a typo
// degrades gracefully instead of rendering "undefined".
export const translations = {
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      education: "Education",
      publications: "Publications",
      skills: "Skills",
      contact: "Contact",
    },
    header: {
      openMenu: "Open menu",
      closeMenu: "Close menu",
      switchToDark: "Switch to dark mode",
      switchToLight: "Switch to light mode",
      switchToArabic: "Switch to Arabic",
      switchToEnglish: "Switch to English",
      skipToContent: "Skip to content",
    },
    hero: {
      eyebrow: "Available for new opportunities",
      greeting: "Hi, I'm",
      name: "Wael Hamwi",
      title: "Team Lead | Full Stack Web & Mobile Developer | AI Specialist",
      subtitle:
        "Innovating at the intersection of telecommunications, web technologies, and artificial intelligence. Expert in building numerous websites using a wide range of techniques and frameworks, with a proven track record in advanced development and academic research.",
      downloadCv: "Download CV",
      getInTouch: "Get in touch",
      avatarAlt: "Portrait of Wael Hamwi",
      verified: "Verified profile",
    },
    stats: {
      experience: "Years building for the web",
      projects: "Products shipped",
      technologies: "Technologies in daily use",
      publications: "Scopus-indexed papers",
    },
    projects: {
      eyebrow: "Selected work",
      heading: "Projects",
      lead: "Production apps, client platforms and research tools — filter by the stack you care about.",
      demo: "demo",
      liveSite: "live site",
      sourceCode: "source code",
      showing: "Showing {count} of {total} projects",
      empty: "No projects match this filter yet.",
      filters: {
        all: "All",
        ai: "Web/AI",
        datamining: "Data Mining",
      },
    },
    skills: {
      eyebrow: "Toolbox",
      heading: "Skills",
      lead: "The stack I reach for, from database and server to interface and model.",
      searchLabel: "Search skills",
      searchPlaceholder: "Search a technology…",
      empty: "No skill matches that search.",
    },
    education: {
      eyebrow: "Background",
      heading: "Education and experience",
      lead: "Engineering degree, a master's in web technology, and the years since spent shipping.",
    },
    publications: {
      eyebrow: "Research",
      heading: "Publications and certifications",
      lead: "Peer-reviewed work, academic records and professional recognition.",
      previous: "Previous publication",
      next: "Next publication",
      goTo: "Go to publication {index}",
      counter: "{current} of {total}",
    },
    contact: {
      eyebrow: "Say hello",
      title: "Contact Me",
      subtitle:
        "I am thrilled that you have taken the time to explore my portfolio! If you have any questions, feedback, or collaboration opportunities, feel free to reach out. I would love to connect with you.",
      nameLabel: "Your Name:",
      emailLabel: "Email Address:",
      messageLabel: "Leave a Message:",
      submit: "Submit",
      submitting: "Submitting..",
      success: "Thanks for joining",
      successDetail: "Your message is on its way — I usually reply within a day.",
      mapTitle: "Location map",
      emailDirect: "Email me directly",
      showMap: "Show map",
    },
    footer: {
      builtWith: "Built with ❤️ using React.",
      rights: "All rights reserved.",
    },
    common: {
      scrollUp: "Back to top",
    },
  },

  ar: {
    nav: {
      about: "نبذة عني",
      projects: "المشاريع",
      education: "التعليم",
      publications: "المنشورات",
      skills: "المهارات",
      contact: "تواصل معي",
    },
    header: {
      openMenu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
      switchToDark: "التبديل إلى الوضع الداكن",
      switchToLight: "التبديل إلى الوضع الفاتح",
      switchToArabic: "التبديل إلى العربية",
      switchToEnglish: "التبديل إلى الإنجليزية",
      skipToContent: "تخطَّ إلى المحتوى",
    },
    hero: {
      eyebrow: "متاح لفرص عمل جديدة",
      greeting: "مرحباً، أنا",
      name: "وائل الحموي",
      title: "قائد فريق | مطوّر ويب وتطبيقات موبايل متكامل | مختص ذكاء اصطناعي",
      subtitle:
        "أبتكر عند تقاطع الاتصالات وتقنيات الويب والذكاء الاصطناعي. خبير في بناء عدد كبير من المواقع باستخدام مجموعة واسعة من التقنيات وأطر العمل، مع سجل حافل في التطوير المتقدّم والبحث الأكاديمي.",
      downloadCv: "تحميل السيرة الذاتية",
      getInTouch: "تواصل معي",
      avatarAlt: "صورة وائل الحموي",
      verified: "حساب موثّق",
    },
    stats: {
      experience: "سنوات في تطوير الويب",
      projects: "منتجات تم إطلاقها",
      technologies: "تقنية أستخدمها يومياً",
      publications: "أبحاث مفهرسة في Scopus",
    },
    projects: {
      eyebrow: "أعمال مختارة",
      heading: "المشاريع",
      lead: "تطبيقات إنتاجية ومنصّات لعملاء وأدوات بحثية — صنّفها حسب التقنية التي تهمّك.",
      demo: "عرض",
      liveSite: "الموقع المباشر",
      sourceCode: "الشيفرة المصدرية",
      showing: "عرض {count} من أصل {total} مشروعاً",
      empty: "لا توجد مشاريع مطابقة لهذا التصنيف بعد.",
      filters: {
        all: "الكل",
        ai: "ويب / ذكاء اصطناعي",
        datamining: "تنقيب البيانات",
      },
    },
    skills: {
      eyebrow: "أدواتي",
      heading: "المهارات",
      lead: "التقنيات التي أعتمد عليها، من قاعدة البيانات والخادم إلى الواجهة والنماذج.",
      searchLabel: "ابحث في المهارات",
      searchPlaceholder: "ابحث عن تقنية…",
      empty: "لا توجد مهارة مطابقة لهذا البحث.",
    },
    education: {
      eyebrow: "الخلفية",
      heading: "التعليم والخبرات",
      lead: "شهادة هندسة، وماجستير في تقانة الويب، وسنوات من العمل والإنجاز.",
    },
    publications: {
      eyebrow: "البحث العلمي",
      heading: "المنشورات والشهادات",
      lead: "أبحاث محكّمة وسجلات أكاديمية وتقدير مهني.",
      previous: "المنشور السابق",
      next: "المنشور التالي",
      goTo: "الانتقال إلى المنشور {index}",
      counter: "{current} من {total}",
    },
    contact: {
      eyebrow: "لنتحدث",
      title: "تواصل معي",
      subtitle:
        "يسعدني أنك خصصت وقتاً لتصفّح أعمالي! إن كان لديك أي سؤال أو ملاحظة أو فرصة للتعاون، لا تتردد في التواصل. يسرّني أن أتعرّف عليك.",
      nameLabel: "الاسم:",
      emailLabel: "البريد الإلكتروني:",
      messageLabel: "اترك رسالة:",
      submit: "إرسال",
      submitting: "جارٍ الإرسال..",
      success: "شكراً لتواصلك",
      successDetail: "وصلت رسالتك — عادةً ما أردّ خلال يوم واحد.",
      mapTitle: "خريطة الموقع",
      emailDirect: "راسلني مباشرة",
      showMap: "إظهار الخريطة",
    },
    footer: {
      builtWith: "صُنع بـ ❤️ باستخدام React.",
      rights: "جميع الحقوق محفوظة.",
    },
    common: {
      scrollUp: "العودة للأعلى",
    },
  },
};

export const LANGUAGES = ["en", "ar"];

export const LANGUAGE_META = {
  en: { code: "EN", label: "English", dir: "ltr" },
  ar: { code: "ع", label: "العربية", dir: "rtl" },
};
