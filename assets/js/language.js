document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const translations = {
        en: {
            pageTitle: "Amro Gamar Aldwlah - Software Engineer & AI Builder",
            navHome: "Home",
            navAbout: "About",
            navProjects: "Projects",
            navBlog: "Blog",
            heroTitleLine1: 'A <span class="hero-accent">mechatronics</span> engineer',
            heroTitleLine2: "specialized in software.",
            heroDescription: "Hi, I'm Amro Gamar Aldwlah, focused on designing and building software and AI systems that turn data into decisions people can actually rely on.",
            downloadCv: "Download CV",
            seeProjects: "See All Projects",
            aboutLabel: "ABOUT ME",
            aboutTitle: "An <span>Engineer</span> Who Turns Ideas Into Working Systems, In <span>Code</span> and In the <span>Physical World</span>.",
            aboutDescriptionOne: "Hi, I'm Amro Gamar Aldwlah, a mechatronics engineer specialized in software. I design and build software and AI systems, and occasionally the hardware they run on, with a focus on things that actually work outside a demo or a lab.",
            aboutDescriptionTwo: "I care about systems that don't just look finished, they have to hold up under real constraints: real data, real hardware, real failure points. That's the mechatronics instinct showing up in how I approach software and AI: build it like it has to survive contact with reality.",
            experienceTitle: "Education & Experience",
            experienceIntro: "A track record across ML, AI product development, and full-stack engineering, building things that actually ship and get used.",
            experienceOneDate: "2026 – Present",
            experienceOneRole: "@ Software Engineer · Riyadh, Saudi Arabia (Remote)",
            experienceOneDescription: "Building client-facing websites and internal business systems, including CRM and ERP platforms end to end: database design, backend APIs, cloud deployment, and frontend. Working directly with business stakeholders to turn real requirements into production software.",
            experienceTwoRole: "@ AI Engineer · Cairo, Egypt (Hybrid)",
            experienceTwoDescription: "Built and deployed AI-powered SaaS products from concept to launch, integrating LLMs and automation pipelines into production applications, covering model integration, backend APIs, frontend, and deployment.",
            experienceThreeRole: "@ Full-Stack Developer · Makkah, Saudi Arabia (Remote)",
            experienceThreeDescription: "Customized themes with Elementor, PHP, and custom CSS/JS, and led performance optimization for speed and Core Web Vitals. Integrated WooCommerce and payment gateways, and handled deployment, DNS, SSL, and hosting.",
            experienceFourDate: "Feb 2025 – Mar 2025",
            experienceFourRole: "@ Machine Learning Engineer Intern · Remote",
            experienceFourDescription: "Worked on two ML projects—EDA, feature engineering, and model development/fine-tuning with TensorFlow/PyTorch. Optimized performance through hyperparameter tuning, and deployed models with Flask/Docker.",
            branding: "Branding",
            mockup: "Mockup",
            video: "Video",
            projectOne: "Glasses of Cocktail",
            projectTwo: "A Branch with Flowers",
            projectThree: "Orange Rose Flower",
            projectFour: "Green Plant on a Desk",
            projectFive: "Orange Rose Flower",
            companies: "Companies I Worked With",
            ctaTitle: "Are you ready to kickstart your project?",
            ctaDescription: "Reach out and let's make it happen ✨. I'm also available for full-time or part-time opportunities to push the boundaries of technology and deliver exceptional work.",
            letsTalk: "Let's Talk",
            copyright: "Copyright Amro Gamar Aldwlah. All Rights Reserved."
        },
        ar: {
            pageTitle: "عمرو قمر الدولة - مهندس برمجيات ومطوّر ذكاء اصطناعي",
            navHome: "الرئيسية",
            navAbout: "من أنا",
            navProjects: "المشاريع",
            navBlog: "المدونة",
            heroTitleLine1: 'مهندس <span class="hero-accent">ميكاترونكس</span>',
            heroTitleLine2: "متخصص في البرمجيات.",
            heroDescription: "مرحبًا، أنا عمرو قمر الدولة، أركز على تصميم وبناء أنظمة برمجية وذكاء اصطناعي تحوّل البيانات إلى قرارات يمكن للناس الاعتماد عليها فعلًا.",
            downloadCv: "تنزيل السيرة الذاتية",
            seeProjects: "عرض جميع المشاريع",
            aboutLabel: "من أنا",
            aboutTitle: "<span>مهندس</span> يحوّل الأفكار إلى أنظمة تعمل، في <span>البرمجيات</span> وفي <span>العالم المادي</span>.",
            aboutDescriptionOne: "مرحبًا، أنا عمرو قمر الدولة، مهندس ميكاترونكس متخصص في البرمجيات. أصمم وأبني أنظمة برمجية وحلول ذكاء اصطناعي، وأحيانًا الأجهزة التي تعمل عليها، مع التركيز على بناء أشياء تعمل فعلًا خارج نطاق العروض التجريبية أو المختبرات.",
            aboutDescriptionTwo: "أهتم بالأنظمة التي لا تبدو مكتملة فحسب، بل تصمد أمام القيود الحقيقية: بيانات حقيقية، وأجهزة حقيقية، ونقاط فشل حقيقية. هذه هي عقلية الميكاترونكس في تعاملي مع البرمجيات والذكاء الاصطناعي: أبنيها لتصمد عند مواجهة الواقع.",
            experienceTitle: "التعليم والخبرة",
            experienceIntro: "سجل عملي يمتد عبر تعلم الآلة، وتطوير منتجات الذكاء الاصطناعي، وهندسة البرمجيات المتكاملة، مع بناء منتجات تُطلق فعليًا ويستخدمها الناس.",
            experienceOneDate: "2026 – حتى الآن",
            experienceOneRole: "@ مهندس برمجيات · الرياض، المملكة العربية السعودية (عن بُعد)",
            experienceOneDescription: "أبني مواقع موجهة للعملاء وأنظمة أعمال داخلية، تشمل منصات إدارة علاقات العملاء وتخطيط موارد المؤسسات من البداية إلى النهاية: تصميم قواعد البيانات، وواجهات البرمجة الخلفية، والنشر السحابي، والواجهات الأمامية. أعمل مباشرة مع أصحاب المصلحة لتحويل المتطلبات الفعلية إلى برمجيات جاهزة للإنتاج.",
            experienceTwoRole: "@ مهندس ذكاء اصطناعي · القاهرة، مصر (هجين)",
            experienceTwoDescription: "بنيت وأطلقت منتجات برمجية خدمية مدعومة بالذكاء الاصطناعي من الفكرة إلى الإطلاق، مع دمج النماذج اللغوية الكبيرة ومسارات الأتمتة في تطبيقات إنتاجية، بما يشمل دمج النماذج، وواجهات البرمجة الخلفية، والواجهات الأمامية، والنشر.",
            experienceThreeRole: "@ مطوّر متكامل · مكة، المملكة العربية السعودية (عن بُعد)",
            experienceThreeDescription: "خصصت القوالب باستخدام Elementor وPHP وCSS وJavaScript، وقُدت تحسين الأداء والسرعة ومؤشرات Core Web Vitals. كما دمجت WooCommerce وبوابات الدفع، وتوليت النشر وDNS وSSL والاستضافة.",
            experienceFourDate: "فبراير 2025 – مارس 2025",
            experienceFourRole: "@ متدرب مهندس تعلم آلة · عن بُعد",
            experienceFourDescription: "عملت على مشروعين في تعلم الآلة شَمِلا تحليل البيانات الاستكشافي، وهندسة الخصائص، وتطوير النماذج وضبطها باستخدام TensorFlow وPyTorch. حسّنت الأداء من خلال ضبط المعاملات الفائقة، ونشرت النماذج باستخدام Flask وDocker.",
            branding: "هوية بصرية",
            mockup: "نموذج تصميم",
            video: "فيديو",
            projectOne: "كؤوس الكوكتيل",
            projectTwo: "غصن مزهر",
            projectThree: "زهرة ورد برتقالية",
            projectFour: "نبتة خضراء على مكتب",
            projectFive: "زهرة ورد برتقالية",
            companies: "شركات عملت معها",
            ctaTitle: "هل أنت مستعد لبدء مشروعك؟",
            ctaDescription: "تواصل معي ولنحوّل فكرتك إلى واقع ✨. أنا متاح أيضًا لفرص العمل بدوام كامل أو جزئي لتجاوز الحدود التقنية وتقديم عمل استثنائي.",
            letsTalk: "لنتحدث",
            copyright: "حقوق النشر محفوظة لعمرو قمر الدولة. جميع الحقوق محفوظة."
        }
    };

    const toggle = document.getElementById("language-toggle");
    let currentLanguage = "en";

    try {
        currentLanguage = localStorage.getItem("portfolioLanguage") === "ar" ? "ar" : "en";
    } catch (error) {
        currentLanguage = "en";
    }

    function setLanguage(language) {
        const isArabic = language === "ar";
        const dictionary = translations[language];

        document.documentElement.lang = language;
        document.documentElement.dir = isArabic ? "rtl" : "ltr";
        document.body.classList.toggle("rtl", isArabic);
        document.title = dictionary.pageTitle;

        document.querySelectorAll("[data-i18n]").forEach(function (element) {
            const key = element.getAttribute("data-i18n");
            if (dictionary[key]) {
                element.textContent = dictionary[key];
            }
        });

        document.querySelectorAll("[data-i18n-html]").forEach(function (element) {
            const key = element.getAttribute("data-i18n-html");
            if (dictionary[key]) {
                element.innerHTML = dictionary[key];
            }
        });

        toggle.textContent = isArabic ? "English" : "العربية";
        toggle.setAttribute("aria-label", isArabic ? "Switch to English" : "التبديل إلى العربية");
        currentLanguage = language;

        try {
            localStorage.setItem("portfolioLanguage", language);
        } catch (error) {
            // Language switching still works when storage is unavailable.
        }
    }

    toggle.addEventListener("click", function () {
        setLanguage(currentLanguage === "en" ? "ar" : "en");
    });

    setLanguage(currentLanguage);
});
