export type Language = "en" | "ar";

export type DictionaryKey =
  | "pageTitle"
  | "navHome"
  | "navAbout"
  | "navProjects"
  | "navBlog"
  | "heroBadgeLabel"
  | "heroBadgeText"
  | "heroTitleLine1"
  | "heroTitleLine2"
  | "heroDescription"
  | "downloadCv"
  | "seeProjects"
  | "aboutLabel"
  | "aboutTitle"
  | "aboutDescriptionOne"
  | "aboutDescriptionTwo"
  | "experienceTitle"
  | "experienceIntro"
  | "companies"
  | "projectsEmpty"
  | "companiesEmpty"
  | "experienceEmpty"
  | "ctaTitle"
  | "ctaDescription"
  | "letsTalk"
  | "copyright"
  | "langToggle"
  | "langToggleAria";

export const dictionaries: Record<Language, Record<DictionaryKey, string>> = {
  en: {
    pageTitle: "Amro Gamar Aldwlah - Software Engineer & AI Builder",
    navHome: "Home",
    navAbout: "About",
    navProjects: "Projects",
    navBlog: "Blog",
    heroBadgeLabel: "Available",
    heroBadgeText: "Open for software & AI projects",
    heroTitleLine1: "A mechatronics engineer",
    heroTitleLine2: "specialized in software.",
    heroDescription:
      "Hi, I'm Amro Gamar Aldwlah, focused on designing and building software and AI systems that turn data into decisions people can actually rely on.",
    downloadCv: "Download CV",
    seeProjects: "See All Projects",
    aboutLabel: "ABOUT ME",
    aboutTitle:
      'An <span>Engineer</span> Who Turns Ideas Into Working Systems, In <span>Code</span> and In the <span>Physical World</span>.',
    aboutDescriptionOne:
      "Hi, I'm Amro Gamar Aldwlah, a mechatronics engineer specialized in software. I design and build software and AI systems, and occasionally the hardware they run on, with a focus on things that actually work outside a demo or a lab.",
    aboutDescriptionTwo:
      "I care about systems that don't just look finished, they have to hold up under real constraints: real data, real hardware, real failure points. That's the mechatronics instinct showing up in how I approach software and AI: build it like it has to survive contact with reality.",
    experienceTitle: "Education & Experience",
    experienceIntro:
      "A track record across ML, AI product development, and full-stack engineering, building things that actually ship and get used.",
    companies: "Companies I Worked With",
    projectsEmpty: "Projects coming soon.",
    companiesEmpty: "Company logos coming soon.",
    experienceEmpty: "Experience timeline coming soon.",
    ctaTitle: "Are you ready to kickstart your project?",
    ctaDescription:
      "Reach out and let's make it happen. I'm also available for full-time or part-time opportunities to push the boundaries of technology and deliver exceptional work.",
    letsTalk: "Let's Talk",
    copyright: "Copyright Amro Gamar Aldwlah. All Rights Reserved.",
    langToggle: "العربية",
    langToggleAria: "Switch to Arabic",
  },
  ar: {
    pageTitle: "عمرو قمر الدولة - مهندس برمجيات ومطوّر ذكاء اصطناعي",
    navHome: "الرئيسية",
    navAbout: "من أنا",
    navProjects: "المشاريع",
    navBlog: "المدونة",
    heroBadgeLabel: "متاح",
    heroBadgeText: "مفتوح لمشاريع البرمجيات والذكاء الاصطناعي",
    heroTitleLine1: "مهندس ميكاترونكس",
    heroTitleLine2: "متخصص في البرمجيات.",
    heroDescription:
      "مرحبًا، أنا عمرو قمر الدولة، أركز على تصميم وبناء أنظمة برمجية وذكاء اصطناعي تحوّل البيانات إلى قرارات يمكن للناس الاعتماد عليها فعلًا.",
    downloadCv: "تنزيل السيرة الذاتية",
    seeProjects: "عرض جميع المشاريع",
    aboutLabel: "من أنا",
    aboutTitle:
      '<span>مهندس</span> يحوّل الأفكار إلى أنظمة تعمل، في <span>البرمجيات</span> وفي <span>العالم المادي</span>.',
    aboutDescriptionOne:
      "مرحبًا، أنا عمرو قمر الدولة، مهندس ميكاترونكس متخصص في البرمجيات. أصمم وأبني أنظمة برمجية وحلول ذكاء اصطناعي، وأحيانًا الأجهزة التي تعمل عليها، مع التركيز على بناء أشياء تعمل فعلًا خارج نطاق العروض التجريبية أو المختبرات.",
    aboutDescriptionTwo:
      "أهتم بالأنظمة التي لا تبدو مكتملة فحسب، بل تصمد أمام القيود الحقيقية: بيانات حقيقية، وأجهزة حقيقية، ونقاط فشل حقيقية. هذه هي عقلية الميكاترونكس في تعاملي مع البرمجيات والذكاء الاصطناعي: أبنيها لتصمد عند مواجهة الواقع.",
    experienceTitle: "التعليم والخبرة",
    experienceIntro:
      "سجل عملي يمتد عبر تعلم الآلة، وتطوير منتجات الذكاء الاصطناعي، وهندسة البرمجيات المتكاملة، مع بناء منتجات تُطلق فعليًا ويستخدمها الناس.",
    companies: "شركات عملت معها",
    projectsEmpty: "المشاريع قادمة قريبًا.",
    companiesEmpty: "شعارات الشركات قادمة قريبًا.",
    experienceEmpty: "سجل الخبرة قادم قريبًا.",
    ctaTitle: "هل أنت مستعد لبدء مشروعك؟",
    ctaDescription:
      "تواصل معي ولنحوّل فكرتك إلى واقع. أنا متاح أيضًا لفرص العمل بدوام كامل أو جزئي لتجاوز الحدود التقنية وتقديم عمل استثنائي.",
    letsTalk: "لنتحدث",
    copyright: "حقوق النشر محفوظة لعمرو قمر الدولة. جميع الحقوق محفوظة.",
    langToggle: "English",
    langToggleAria: "Switch to English",
  },
};
