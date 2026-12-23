(function () {
  "use strict";

  const content = window.PORTFOLIO_CONTENT || {};
  const html = document.documentElement;
  const supportedLanguages = ["en", "fr", "ar"];
  let dialogOpener = null;
  let articleRenderVersion = 0;
  const markdownCache = new Map();
  const journalState = { language: "en", articles: [], category: "all", opener: null };
  const activityState = { language: "en", activities: [], category: "all", opener: null };
  const certificationState = { language: "en", certifications: [], category: "all" };

  const uiTranslations = {
    en: {
      dir: "ltr",
      pageTitle: "Halima Seddik — AI & Data Science Portfolio",
      pageDescription: "Portfolio of Halima Seddik, an ESTIN 2CS student in Artificial Intelligence and Data Science and software development.",
      brandName: "Halima Seddik",
      brandSub: "AI & Data Science",
      navAbout: "Identity",
      navSkills: "Capabilities",
      navProjects: "Projects",
      navJournal: "Journal",
      navActivities: "Activities",
      navCertifications: "Certifications",
      navExperience: "Learning Journey",
      navContact: "Contact",
      skipToContent: "Skip to main content",
      heroBadge: "Cinematic Palestinian Night · AI & Data Science",
      heroHeadline: "BUILDING INTELLIGENCE.<br>CREATING IMPACT.",
      heroSubtitle: "AI & Data Science Student | Software Developer | AI Enthusiast",
      heroIntro: "I explore AI and data science through hands-on work, building practical applications that turn data and AI techniques into useful tools.",
      ctaExplore: "Explore My Work",
      ctaContact: "Contact Me",
      aboutTag: "01 / Identity & Craft",
      aboutTitle: "Rooted in Heritage. Engineered for Tomorrow.",
      aboutBody: "AI & Data Science student at ESTIN, with a strong foundation in computer science and software development. I enjoy building practical intelligent systems, exploring machine learning, and turning ideas into useful applications.",
      educationLabel: "Education",
      educationField: "Artificial Intelligence & Data Science · 2CS",
      skillsTag: "02 / Technical Capabilities",
      skillsTitle: "Skills & Capabilities",
      skillsAiTitle: "AI & Machine Learning",
      skillsDataTitle: "Data Science & Analytics",
      skillsWebTitle: "Backend & Web Development",
      skillsToolsTitle: "Tools & Engineering",
      projectsTag: "03 / Featured Projects",
      projectsTitle: "Selected Research & Builds",
      filterAll: "All",
      filterAi: "AI & Agents",
      filterData: "Data & ML",
      journalEyebrow: "AI Journal · Notes from practice",
      journalTitle: "Ideas, experiments, and engineering notes.",
      journalIntro: "A growing collection of technical writing on AI, data science, and building practical systems.",
      journalSearchLabel: "Search articles",
      journalSearchPlaceholder: "Search titles, topics, or tags",
      journalFilterLabel: "Filter articles",
      journalCategoryAll: "All topics",
      journalCategoryAi: "Artificial Intelligence",
      journalCategoryMl: "Machine Learning",
      journalCategoryData: "Data Science",
      journalCategoryAgents: "AI Agents",
      journalCategoryEngineering: "Software Engineering",
      journalCategoryProjects: "Project Experiences",
      journalCategoryLearning: "Learning Notes",
      journalFeatured: "Featured article",
      journalReadArticle: "Read article",
      journalReadingMinutes: "min read",
      journalReadingMinutesPlural: "min read",
      journalTags: "Topics",
      journalRelated: "Related work",
      journalReferences: "References",
      journalBack: "← Back to Journal",
      journalEmpty: "No published articles yet. New writing will appear here when ready.",
      journalNoResults: "No articles match this search.",
      journalNotFound: "This article is unavailable or has not been published.",
      journalResultsCount: "{count} published articles",
      activitiesEyebrow: "04 / Activities & Experiences",
      activitiesTitle: "Participation, collaboration, and practice.",
      activitiesIntro: "A curated record of confirmed activities, shared work, and lessons from experience.",
      activitiesFilterLabel: "Filter activities",
      activitiesCategoryAll: "All activities",
      activitiesCategoryCompetitions: "Competitions & Hackathons",
      activitiesCategoryWorkshops: "Workshops & Events",
      activitiesCategoryInitiatives: "Student Initiatives",
      activitiesCategoryVolunteering: "Volunteering",
      activitiesCategoryCollaborative: "Collaborative Experiences",
      activitiesCategoryAchievement: "Competition / Achievement",
      activitiesArchiveLabel: "Activity archive, newest first",
      activitiesEmpty: "No published activities yet. Confirmed experiences will appear here when ready.",
      activitiesNoResults: "No activities are available in this category.",
      activitiesResultsCount: "{count} published activities",
      activitiesViewDetails: "View experience",
      activitiesBack: "← Back to Activities",
      activitiesNotFound: "This activity is unavailable or has not been published.",
      activitiesOrganizationLabel: "Organization",
      activitiesLocationLabel: "Location",
      activitiesRoleLabel: "My role",
      activitiesDescriptionLabel: "Overview",
      activitiesGalleryLabel: "Photos",
      activitiesLinksLabel: "Verified links",
      activitiesRelatedLabel: "Related work",
      teamProject: "Team Project",
      individualProject: "Individual Project",
      viewDetails: "View details",
      closeDetails: "Close",
      contributionLabel: "My contribution",
      problemLabel: "Problem",
      solutionLabel: "Solution",
      approachLabel: "Technical approach",
      architectureLabel: "Architecture",
      resultsLabel: "Results",
      repositoryLabel: "Repository",
      demoLabel: "Live Demo",
      activityContributionLabel: "My contribution",
      activityLessonsLabel: "Lessons learned",
      certificationsEyebrow: "Verified credentials",
      certificationsTitle: "Verified learning and professional training.",
      certificationsIntro: "A record of verified certificates and professional training achievements.",
      certificationsFilterLabel: "Filter certifications",
      certificationsCategoryAll: "All categories",
      certificationsCategoryAiMl: "Artificial Intelligence & Machine Learning",
      certificationsCategoryDataScience: "Data Science",
      certificationsCategorySoftware: "Software Development",
      certificationsCategoryCloud: "Cloud Computing",
      certificationsCategoryIot: "IoT & Embedded Systems",
      certificationsCategoryOther: "Other Technical Training",
      certificationsArchiveLabel: "Published certifications",
      certificationsEmpty: "No verified certificates have been published yet.",
      certificationsNoResults: "No certificates are available in this category.",
      certificationsResultsCount: "{count} published certificates",
      certificationsIssuedBy: "Issued by",
      certificationsIssueDate: "Issued",
      certificationsCredentialId: "Credential ID",
      certificationsSkills: "Skills & topics",
      certificationsViewCredential: "View credential",
      certificationsViewCertificate: "View certificate document",
      journeyEyebrow: "05 / Learning Journey",
      journeyTitle: "Learning, one applied idea at a time.",
      journeyIntro: "A reflective view of my academic path, the ideas I am practicing, and the directions I hope to explore next.",
      journeyAcademicHeading: "Academic Journey",
      journeyMilestonesHeading: "Technical Milestones",
      journeyExploringHeading: "Currently Exploring",
      journeyDirectionHeading: "Future Direction",
      journeyEmpty: "No learning entries are published yet.",
      journeyStatusLearning: "In progress",
      journeyStatusPracticing: "Practicing",
      journeyStatusApplied: "Applied in a project",
      journeyStatusExploring: "Exploring",
      journeyStatusFuture: "Future direction",
      journeyProjectAction: "View project",
      journeyArticleAction: "Read article",
      expTag: "06 / Experience & Education",
      academicFocusTitle: "Academic Focus",
      academicFocusBody: "Machine Learning · Data Science · Software Development",
      learningTitle: "Continuous Learning",
      learningBody: "Learning through hands-on projects, technical practice and structured study. Certificates are shown only after their exact title and issuer are verified.",
      contactTag: "07 / Connect",
      contactTitle: "Let's Build Intelligent Systems.",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      themeDark: "Switch to dark theme",
      themeLight: "Switch to light theme",
      languageLabel: "Language",
      filterLabel: "Filter projects",
      accuracyLabel: "Accuracy",
      churnF1Label: "Churn F1",
      experienceField: "Artificial Intelligence & Data Science",
      portraitAlt: "Illustration of a hijabi student working on a laptop",
      portraitIllustration: "Illustrated avatar",
      portraitSubtitle: "AI & Data Science · Software Development",
      artworkDisclaimer: "Concept illustration · not a product screenshot",
      primaryNav: "Primary navigation",
      mobileNav: "Mobile navigation",
      creditsLabel: "Credits & licenses"
    },
    fr: {
      dir: "ltr",
      pageTitle: "Halima Seddik — Portfolio IA & Science des données",
      pageDescription: "Portfolio de Halima Seddik, étudiante en 2CS à ESTIN en intelligence artificielle et science des données.",
      brandName: "Halima Seddik",
      brandSub: "IA & Science des données",
      navAbout: "Identité",
      navSkills: "Compétences",
      navProjects: "Projets",
      navJournal: "Journal",
      navActivities: "Activités",
      navCertifications: "Certifications",
      navExperience: "Parcours d’apprentissage",
      navContact: "Contact",
      skipToContent: "Aller au contenu principal",
      heroBadge: "Nuit palestinienne cinématique · IA & Science des données",
      heroHeadline: "CONSTRUIRE L’INTELLIGENCE.<br>CRÉER L’IMPACT.",
      heroSubtitle: "Étudiante en IA & Science des données | Développeuse logiciel | Passionnée d’IA",
      heroIntro: "J’explore l’IA et la science des données par la pratique, en construisant des applications utiles autour des données et des techniques d’IA.",
      ctaExplore: "Voir mes projets",
      ctaContact: "Me contacter",
      aboutTag: "01 / Identité & savoir-faire",
      aboutTitle: "Ancrée dans l’héritage. Pensée pour demain.",
      aboutBody: "Étudiante en IA et science des données à ESTIN, avec une solide base en informatique et développement logiciel. J’aime construire des systèmes intelligents utiles, explorer l’apprentissage automatique et transformer les idées en applications.",
      educationLabel: "Études",
      educationField: "IA & Science des données · 2CS",
      skillsTag: "02 / Compétences techniques",
      skillsTitle: "Compétences & domaines",
      skillsAiTitle: "IA & apprentissage automatique",
      skillsDataTitle: "Science des données & analytique",
      skillsWebTitle: "Développement Backend & Web",
      skillsToolsTitle: "Outils & ingénierie",
      projectsTag: "03 / Projets sélectionnés",
      projectsTitle: "Travaux & recherches",
      filterAll: "Tous",
      filterAi: "IA & Agents",
      filterData: "Data & ML",
      journalEyebrow: "Journal IA · Notes de pratique",
      journalTitle: "Idées, expériences et notes d’ingénierie.",
      journalIntro: "Une collection évolutive d’articles techniques sur l’IA, la science des données et la création de systèmes utiles.",
      journalSearchLabel: "Rechercher des articles",
      journalSearchPlaceholder: "Rechercher un titre, un sujet ou un mot-clé",
      journalFilterLabel: "Filtrer les articles",
      journalCategoryAll: "Tous les sujets",
      journalCategoryAi: "Intelligence artificielle",
      journalCategoryMl: "Apprentissage automatique",
      journalCategoryData: "Science des données",
      journalCategoryAgents: "Agents IA",
      journalCategoryEngineering: "Génie logiciel",
      journalCategoryProjects: "Expériences de projet",
      journalCategoryLearning: "Notes d’apprentissage",
      journalFeatured: "Article à la une",
      journalReadArticle: "Lire l’article",
      journalReadingMinutes: "min de lecture",
      journalReadingMinutesPlural: "min de lecture",
      journalTags: "Sujets",
      journalRelated: "Pour aller plus loin",
      journalReferences: "Références",
      journalBack: "← Retour au Journal",
      journalEmpty: "Aucun article publié pour le moment. Les nouveaux textes paraîtront ici.",
      journalNoResults: "Aucun article ne correspond à cette recherche.",
      journalNotFound: "Cet article est indisponible ou n’a pas été publié.",
      journalResultsCount: "{count} articles publiés",
      activitiesEyebrow: "04 / Activités & expériences",
      activitiesTitle: "Participation, collaboration et pratique.",
      activitiesIntro: "Un aperçu d’activités confirmées, de travaux partagés et de leçons tirées de l’expérience.",
      activitiesFilterLabel: "Filtrer les activités",
      activitiesCategoryAll: "Toutes les activités",
      activitiesCategoryCompetitions: "Concours et hackathons",
      activitiesCategoryWorkshops: "Ateliers et événements",
      activitiesCategoryInitiatives: "Initiatives étudiantes",
      activitiesCategoryVolunteering: "Bénévolat",
      activitiesCategoryCollaborative: "Expériences collaboratives",
      activitiesCategoryAchievement: "Concours / Réussite",
      activitiesArchiveLabel: "Archives des activités, des plus récentes aux plus anciennes",
      activitiesEmpty: "Aucune activité publiée pour le moment. Les expériences confirmées paraîtront ici lorsqu’elles seront prêtes.",
      activitiesNoResults: "Aucune activité n’est disponible dans cette catégorie.",
      activitiesResultsCount: "{count} activités publiées",
      activitiesViewDetails: "Voir l’expérience",
      activitiesBack: "← Retour aux activités",
      activitiesNotFound: "Cette activité est indisponible ou n’a pas été publiée.",
      activitiesOrganizationLabel: "Organisation",
      activitiesLocationLabel: "Lieu",
      activitiesRoleLabel: "Mon rôle",
      activitiesDescriptionLabel: "Présentation",
      activitiesGalleryLabel: "Photos",
      activitiesLinksLabel: "Liens vérifiés",
      activitiesRelatedLabel: "Travaux associés",
      teamProject: "Projet d’équipe",
      individualProject: "Projet individuel",
      viewDetails: "Voir les détails",
      closeDetails: "Fermer",
      contributionLabel: "Ma contribution",
      problemLabel: "Problème",
      solutionLabel: "Solution",
      approachLabel: "Approche technique",
      architectureLabel: "Architecture",
      resultsLabel: "Résultats",
      repositoryLabel: "Dépôt",
      demoLabel: "Démo en direct",
      activityContributionLabel: "Ma contribution",
      activityLessonsLabel: "Leçons retenues",
      certificationsEyebrow: "Titres vérifiés",
      certificationsTitle: "Formations et apprentissages vérifiés.",
      certificationsIntro: "Un aperçu des certificats vérifiés et des formations professionnelles.",
      certificationsFilterLabel: "Filtrer les certifications",
      certificationsCategoryAll: "Toutes les catégories",
      certificationsCategoryAiMl: "Intelligence artificielle et apprentissage automatique",
      certificationsCategoryDataScience: "Science des données",
      certificationsCategorySoftware: "Développement logiciel",
      certificationsCategoryCloud: "Informatique en nuage",
      certificationsCategoryIot: "IoT et systèmes embarqués",
      certificationsCategoryOther: "Autres formations techniques",
      certificationsArchiveLabel: "Certifications publiées",
      certificationsEmpty: "Aucun certificat vérifié n’a encore été publié.",
      certificationsNoResults: "Aucun certificat n’est disponible dans cette catégorie.",
      certificationsResultsCount: "{count} certificats publiés",
      certificationsIssuedBy: "Organisme émetteur",
      certificationsIssueDate: "Délivré le",
      certificationsCredentialId: "Identifiant du titre",
      certificationsSkills: "Compétences et sujets",
      certificationsViewCredential: "Voir le titre",
      certificationsViewCertificate: "Voir le document du certificat",
      journeyEyebrow: "05 / Parcours d’apprentissage",
      journeyTitle: "Apprendre, une idée mise en pratique à la fois.",
      journeyIntro: "Un regard réfléchi sur mon parcours académique, les idées que je mets en pratique et les domaines que j’espère explorer ensuite.",
      journeyAcademicHeading: "Parcours académique",
      journeyMilestonesHeading: "Étapes techniques",
      journeyExploringHeading: "Explorations actuelles",
      journeyDirectionHeading: "Orientations futures",
      journeyEmpty: "Aucune étape d’apprentissage n’est publiée pour le moment.",
      journeyStatusLearning: "En cours",
      journeyStatusPracticing: "En pratique",
      journeyStatusApplied: "Mis en pratique dans un projet",
      journeyStatusExploring: "En exploration",
      journeyStatusFuture: "Orientation future",
      journeyProjectAction: "Voir le projet",
      journeyArticleAction: "Lire l’article",
      expTag: "06 / Expérience & études",
      academicFocusTitle: "Axes académiques",
      academicFocusBody: "Apprentissage automatique · Science des données · Développement logiciel",
      learningTitle: "Apprentissage continu",
      learningBody: "Apprentissage par projets pratiques, exercice technique et étude structurée. Les certificats ne sont affichés qu’après vérification du titre et de l’organisme.",
      contactTag: "07 / Contact",
      contactTitle: "Construisons des systèmes intelligents.",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      themeDark: "Passer au thème sombre",
      themeLight: "Passer au thème clair",
      languageLabel: "Langue",
      filterLabel: "Filtrer les projets",
      accuracyLabel: "Exactitude",
      churnF1Label: "F1 désabonnement",
      experienceField: "Intelligence artificielle & Science des données",
      portraitAlt: "Illustration d’une étudiante portant un hijab et travaillant sur un ordinateur portable",
      portraitIllustration: "Avatar illustré",
      portraitSubtitle: "IA & Science des données · Développement logiciel",
      artworkDisclaimer: "Illustration conceptuelle · pas une capture du produit",
      primaryNav: "Navigation principale",
      mobileNav: "Navigation mobile",
      creditsLabel: "Crédits et licences"
    },
    ar: {
      dir: "rtl",
      pageTitle: "حليمة صديق — معرض أعمال الذكاء الاصطناعي وعلوم البيانات",
      pageDescription: "معرض أعمال حليمة صديق، طالبة 2CS في ESTIN بالذكاء الاصطناعي وعلوم البيانات وتطوير البرمجيات.",
      brandName: "حليمة صديق",
      brandSub: "الذكاء الاصطناعي وعلوم البيانات",
      navAbout: "الهوية",
      navSkills: "المهارات",
      navProjects: "المشاريع",
      navJournal: "المجلة",
      navActivities: "الأنشطة",
      navCertifications: "الشهادات والتكوينات",
      navExperience: "رحلة التعلّم",
      navContact: "تواصل",
      skipToContent: "انتقل إلى المحتوى الرئيسي",
      heroBadge: "ليلة فلسطينية سينمائية · الذكاء الاصطناعي وعلوم البيانات",
      heroHeadline: "نبني الذكاء.<br>ونصنع الأثر.",
      heroSubtitle: "طالبة ذكاء اصطناعي وعلوم بيانات | مطورة برمجيات | مهتمة بالذكاء الاصطناعي",
      heroIntro: "أستكشف الذكاء الاصطناعي وعلوم البيانات بالتطبيق العملي، وأبني تطبيقات مفيدة توظف البيانات وتقنيات الذكاء الاصطناعي.",
      ctaExplore: "استكشف أعمالي",
      ctaContact: "تواصل معي",
      aboutTag: "01 / الهوية والصنعة",
      aboutTitle: "متجذرة في التراث. مصممة للمستقبل.",
      aboutBody: "طالبة في الذكاء الاصطناعي وعلوم البيانات بجامعة ESTIN، ولدي أساس قوي في علوم الحاسوب وتطوير البرمجيات. أحب بناء أنظمة ذكية عملية واستكشاف تعلم الآلة وتحويل الأفكار إلى تطبيقات مفيدة.",
      educationLabel: "الدراسة",
      educationField: "الذكاء الاصطناعي وعلوم البيانات · 2CS",
      skillsTag: "02 / القدرات التقنية",
      skillsTitle: "المهارات والقدرات",
      skillsAiTitle: "الذكاء الاصطناعي وتعلم الآلة",
      skillsDataTitle: "علوم البيانات والتحليلات",
      skillsWebTitle: "تطوير الواجهات والخلفية",
      skillsToolsTitle: "الأدوات والهندسة",
      projectsTag: "03 / المشاريع المميزة",
      projectsTitle: "أعمال وأبحاث مختارة",
      filterAll: "الكل",
      filterAi: "الذكاء الاصطناعي والوكلاء",
      filterData: "البيانات وتعلم الآلة",
      journalEyebrow: "مجلة الذكاء الاصطناعي · ملاحظات من التطبيق",
      journalTitle: "أفكار وتجارب وملاحظات هندسية.",
      journalIntro: "مجموعة متنامية من الكتابات التقنية عن الذكاء الاصطناعي وعلوم البيانات وبناء أنظمة عملية.",
      journalSearchLabel: "ابحث في المقالات",
      journalSearchPlaceholder: "ابحث بالعنوان أو الموضوع أو الوسم",
      journalFilterLabel: "تصفية المقالات",
      journalCategoryAll: "كل المواضيع",
      journalCategoryAi: "الذكاء الاصطناعي",
      journalCategoryMl: "تعلم الآلة",
      journalCategoryData: "علوم البيانات",
      journalCategoryAgents: "وكلاء الذكاء الاصطناعي",
      journalCategoryEngineering: "هندسة البرمجيات",
      journalCategoryProjects: "تجارب المشاريع",
      journalCategoryLearning: "ملاحظات التعلم",
      journalFeatured: "مقال مميز",
      journalReadArticle: "اقرأ المقال",
      journalReadingMinutes: "دقيقة قراءة",
      journalReadingMinutesPlural: "دقائق قراءة",
      journalTags: "المواضيع",
      journalRelated: "مواد ذات صلة",
      journalReferences: "المراجع",
      journalBack: "← العودة إلى المجلة",
      journalEmpty: "لا توجد مقالات منشورة بعد. ستظهر الكتابات الجديدة هنا عند جاهزيتها.",
      journalNoResults: "لا توجد مقالات تطابق هذا البحث.",
      journalNotFound: "هذا المقال غير متاح أو لم يُنشر.",
      journalResultsCount: "{count} مقالات منشورة",
      activitiesEyebrow: "04 / الأنشطة والتجارب",
      activitiesTitle: "مشاركة وتعاون وتعلّم بالممارسة.",
      activitiesIntro: "سجل منتقى لأنشطة مؤكدة وأعمال مشتركة ودروس مستفادة من التجربة.",
      activitiesFilterLabel: "تصفية الأنشطة",
      activitiesCategoryAll: "كل الأنشطة",
      activitiesCategoryCompetitions: "المسابقات والهاكاثونات",
      activitiesCategoryWorkshops: "ورش العمل والفعاليات",
      activitiesCategoryInitiatives: "المبادرات الطلابية",
      activitiesCategoryVolunteering: "التطوع",
      activitiesCategoryCollaborative: "التجارب التعاونية",
      activitiesCategoryAchievement: "مسابقة / إنجاز",
      activitiesArchiveLabel: "أرشيف الأنشطة، من الأحدث إلى الأقدم",
      activitiesEmpty: "لا توجد أنشطة منشورة بعد. ستظهر التجارب المؤكدة هنا عند جاهزيتها.",
      activitiesNoResults: "لا توجد أنشطة متاحة ضمن هذه الفئة.",
      activitiesResultsCount: "{count} نشاط منشور",
      activitiesViewDetails: "عرض التجربة",
      activitiesBack: "العودة إلى الأنشطة ←",
      activitiesNotFound: "هذا النشاط غير متاح أو لم يُنشر.",
      activitiesOrganizationLabel: "الجهة المنظمة",
      activitiesLocationLabel: "المكان",
      activitiesRoleLabel: "دوري",
      activitiesDescriptionLabel: "نبذة",
      activitiesGalleryLabel: "الصور",
      activitiesLinksLabel: "روابط موثقة",
      activitiesRelatedLabel: "أعمال ذات صلة",
      teamProject: "مشروع جماعي",
      individualProject: "مشروع فردي",
      viewDetails: "عرض التفاصيل",
      closeDetails: "إغلاق",
      contributionLabel: "مساهمتي",
      problemLabel: "المشكلة",
      solutionLabel: "الحل",
      approachLabel: "النهج التقني",
      architectureLabel: "البنية",
      resultsLabel: "النتائج",
      repositoryLabel: "المستودع",
      demoLabel: "عرض مباشر",
      activityContributionLabel: "مساهمتي",
      activityLessonsLabel: "ما تعلمته",
      certificationsEyebrow: "اعتمادات موثقة",
      certificationsTitle: "تعلم وتكوين مهني موثّق.",
      certificationsIntro: "سجل للشهادات الموثقة وإنجازات التكوين المهني.",
      certificationsFilterLabel: "تصفية الشهادات والتكوينات",
      certificationsCategoryAll: "كل الفئات",
      certificationsCategoryAiMl: "الذكاء الاصطناعي وتعلم الآلة",
      certificationsCategoryDataScience: "علوم البيانات",
      certificationsCategorySoftware: "تطوير البرمجيات",
      certificationsCategoryCloud: "الحوسبة السحابية",
      certificationsCategoryIot: "إنترنت الأشياء والأنظمة المضمنة",
      certificationsCategoryOther: "تكوينات تقنية أخرى",
      certificationsArchiveLabel: "الشهادات والتكوينات المنشورة",
      certificationsEmpty: "لا توجد شهادات موثقة منشورة بعد.",
      certificationsNoResults: "لا توجد شهادات متاحة ضمن هذه الفئة.",
      certificationsResultsCount: "{count} شهادة منشورة",
      certificationsIssuedBy: "الجهة المانحة",
      certificationsIssueDate: "تاريخ الإصدار",
      certificationsCredentialId: "معرّف الاعتماد",
      certificationsSkills: "المهارات والموضوعات",
      certificationsViewCredential: "عرض الاعتماد",
      certificationsViewCertificate: "عرض مستند الشهادة",
      journeyEyebrow: "05 / رحلة التعلّم",
      journeyTitle: "نتعلّم، فكرةً نطبقها تلو الأخرى.",
      journeyIntro: "عرض تأملي لمساري الأكاديمي، وما أطبقه من أفكار، والاتجاهات التي أطمح إلى استكشافها لاحقًا.",
      journeyAcademicHeading: "المسار الأكاديمي",
      journeyMilestonesHeading: "محطات تقنية",
      journeyExploringHeading: "ما أستكشفه حاليًا",
      journeyDirectionHeading: "اتجاهاتي المستقبلية",
      journeyEmpty: "لا توجد محطات تعلم منشورة بعد.",
      journeyStatusLearning: "قيد التعلّم",
      journeyStatusPracticing: "قيد الممارسة",
      journeyStatusApplied: "مطبّق في مشروع",
      journeyStatusExploring: "أستكشفه حاليًا",
      journeyStatusFuture: "اتجاه مستقبلي",
      journeyProjectAction: "عرض المشروع",
      journeyArticleAction: "قراءة المقال",
      expTag: "06 / الخبرة والدراسة",
      academicFocusTitle: "التركيز الأكاديمي",
      academicFocusBody: "تعلم الآلة · علوم البيانات · تطوير البرمجيات",
      learningTitle: "التعلم المستمر",
      learningBody: "التعلم عبر المشاريع العملية والممارسة التقنية والدراسة المنظمة. لا تظهر الشهادات إلا بعد التحقق من اسمها ومصدرها.",
      contactTag: "07 / تواصل",
      contactTitle: "لننبنِ أنظمة ذكية.",
      openMenu: "فتح قائمة التنقل",
      closeMenu: "إغلاق قائمة التنقل",
      themeDark: "التبديل إلى الوضع الداكن",
      themeLight: "التبديل إلى الوضع الفاتح",
      languageLabel: "اللغة",
      filterLabel: "تصفية المشاريع",
      accuracyLabel: "الدقة",
      churnF1Label: "درجة F1 للتوقف",
      experienceField: "الذكاء الاصطناعي وعلوم البيانات",
      portraitAlt: "رسم توضيحي لطالبة محجبة تعمل على حاسوب محمول",
      portraitIllustration: "صورة رمزية مرسومة",
      portraitSubtitle: "الذكاء الاصطناعي وعلوم البيانات · تطوير البرمجيات",
      artworkDisclaimer: "رسم توضيحي مفاهيمي · ليس لقطة من المنتج",
      primaryNav: "التنقل الرئيسي",
      mobileNav: "تنقل الهاتف",
      creditsLabel: "المصادر والتراخيص"
    }
  };

  function getLanguage() {
    try {
      const saved = localStorage.getItem("hs_modern_language");
      if (supportedLanguages.includes(saved)) return saved;
    } catch (_) {}
    return "en";
  }

  function localized(value, language) {
    if (!value) return "";
    if (typeof value === "string") return value;
    if (value[language]) return value[language];
    if (value.en) return value.en;
    if (value.fr) return value.fr;
    if (value.ar) return value.ar;
    return "";
  }

  function ui(key, language) {
    const dict = uiTranslations[language] || uiTranslations.en;
    return dict[key] || "";
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function isAllowedArticlePath(url) {
    const allowedRoots = [
      new URL("./assets/images/", document.baseURI).pathname,
      new URL("./content/articles/", document.baseURI).pathname
    ];
    return url.origin === window.location.origin &&
      allowedRoots.some(function (root) { return url.pathname.startsWith(root); });
  }

  function safeArticleLink(rawUrl, baseUrl) {
    const value = String(rawUrl || "").trim();
    if (/^#[A-Za-z0-9._:-]*$/.test(value)) return { href: value, external: false };
    try {
      const url = new URL(value, baseUrl || document.baseURI);
      if (url.username || url.password) return null;
      if (url.protocol === "https:" || url.protocol === "http:") {
        return { href: url.href, external: url.origin !== window.location.origin };
      }
      if ((url.protocol === window.location.protocol) && isAllowedArticlePath(url)) {
        return { href: url.href, external: false };
      }
    } catch (error) {
      return null;
    }
    return null;
  }

  function renderMarkdown(markdown, baseUrl) {
    if (typeof markdown !== "string") return "";
    const safeBaseUrl = baseUrl || document.baseURI;
    let htmlOutput = "";
    let paragraphLines = [];
    let listItems = [];
    let listType = "";
    let quoteLines = [];
    let codeLines = null;
    let codeLanguage = "";

    function protect(htmlSnippet, protectedTokens) {
      const token = "\u0000" + protectedTokens.length + "\u0000";
      protectedTokens.push(htmlSnippet);
      return token;
    }

    function renderInline(source) {
      const protectedTokens = [];
      let text = source;

      text = text.replace(/`([^`\n]+)`/g, function (_match, code) {
        return protect("<code>" + escapeHtml(code) + "</code>", protectedTokens);
      });
      text = text.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, function (_match, alt, rawUrl, title) {
        let imageUrl = null;
        try {
          const parsed = new URL(rawUrl, safeBaseUrl);
          if (isAllowedArticlePath(parsed)) imageUrl = parsed.href;
        } catch (error) {
          imageUrl = null;
        }
        if (!imageUrl) return escapeHtml(alt);
        const titleAttribute = title ? ' title="' + escapeHtml(title) + '"' : "";
        return protect('<img src="' + escapeHtml(imageUrl) + '" alt="' + escapeHtml(alt) + '"' + titleAttribute + ' loading="lazy">', protectedTokens);
      });
      text = text.replace(/\[([^\]]+)\]\((?:javascript|data|vbscript):[^)\s]*(?:\)[^)]*)?\)/gi, function (_match, label) {
        return protect(escapeHtml(label), protectedTokens);
      });
      text = text.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, function (_match, label, rawUrl, title) {
        const safeLink = safeArticleLink(rawUrl, safeBaseUrl);
        if (!safeLink) return escapeHtml(label);
        const externalAttributes = safeLink.external ? ' target="_blank" rel="noopener noreferrer"' : "";
        const titleAttribute = title ? ' title="' + escapeHtml(title) + '"' : "";
        return protect('<a href="' + escapeHtml(safeLink.href) + '"' + externalAttributes + titleAttribute + ">" + escapeHtml(label) + "</a>", protectedTokens);
      });
      text = text.replace(/\*\*(.+?)\*\*/g, function (_match, value) {
        return protect("<strong>" + escapeHtml(value) + "</strong>", protectedTokens);
      });
      text = text.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, function (_match, prefix, value) {
        return prefix + protect("<em>" + escapeHtml(value) + "</em>", protectedTokens);
      });

      return escapeHtml(text).replace(/\u0000(\d+)\u0000/g, function (_match, index) {
        return protectedTokens[Number(index)] || "";
      });
    }

    function flushParagraph() {
      if (!paragraphLines.length) return;
      htmlOutput += "<p>" + renderInline(paragraphLines.join(" ")) + "</p>";
      paragraphLines = [];
    }

    function flushList() {
      if (!listItems.length) return;
      const tag = listType === "ol" ? "ol" : "ul";
      htmlOutput += "<" + tag + ">" + listItems.map(function (item) {
        return "<li>" + renderInline(item) + "</li>";
      }).join("") + "</" + tag + ">";
      listItems = [];
      listType = "";
    }

    function flushQuote() {
      if (!quoteLines.length) return;
      htmlOutput += '<blockquote><p>' + quoteLines.map(renderInline).join("<br>") + "</p></blockquote>";
      quoteLines = [];
    }

    function flushCode() {
      if (!codeLines) return;
      const languageClass = /^[a-z0-9_+-]{1,24}$/i.test(codeLanguage) ? ' class="language-' + escapeHtml(codeLanguage) + '"' : "";
      htmlOutput += '<pre><code' + languageClass + ">" + escapeHtml(codeLines.join("\n")) + "</code></pre>";
      codeLines = null;
      codeLanguage = "";
    }

    function flushTextBlocks() {
      flushParagraph();
      flushList();
      flushQuote();
    }

    markdown.split(/\r?\n/).forEach(function (line) {
      const trimmed = line.trim();
      if (codeLines) {
        if (/^```\s*$/.test(trimmed)) flushCode();
        else codeLines.push(line);
        return;
      }
      const fence = trimmed.match(/^```([a-z0-9_+-]*)\s*$/i);
      if (fence) {
        flushTextBlocks();
        codeLines = [];
        codeLanguage = fence[1] || "";
        return;
      }
      if (!trimmed) {
        flushTextBlocks();
        return;
      }
      const heading = trimmed.match(/^(#{1,6})\s+(.+)$/);
      if (heading) {
        flushTextBlocks();
        const level = Math.min(6, heading[1].length + 1);
        htmlOutput += "<h" + level + ">" + renderInline(heading[2]) + "</h" + level + ">";
        return;
      }
      if (/^>\s?/.test(trimmed)) {
        flushParagraph();
        flushList();
        quoteLines.push(trimmed.replace(/^>\s?/, ""));
        return;
      }
      const unordered = trimmed.match(/^[-*+]\s+(.+)$/);
      const ordered = trimmed.match(/^\d+[.)]\s+(.+)$/);
      if (unordered || ordered) {
        flushParagraph();
        flushQuote();
        const nextType = ordered ? "ol" : "ul";
        if (listType && listType !== nextType) flushList();
        listType = nextType;
        listItems.push((unordered || ordered)[1]);
        return;
      }
      flushList();
      flushQuote();
      paragraphLines.push(trimmed);
    });

    flushTextBlocks();
    flushCode();
    return htmlOutput;
  }
  window.renderPortfolioMarkdown = renderMarkdown;

  function applyLanguage(language) {
    const safeLanguage = supportedLanguages.includes(language) ? language : "en";
    const dir = uiTranslations[safeLanguage].dir;
    html.lang = safeLanguage;
    html.dir = dir;
    document.title = ui("pageTitle", safeLanguage);
    const description = document.querySelector('meta[name="description"]');
    const openGraphTitle = document.querySelector('meta[property="og:title"]');
    const openGraphDescription = document.querySelector('meta[property="og:description"]');
    const openGraphLocale = document.querySelector('meta[property="og:locale"]');
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (description) description.content = ui("pageDescription", safeLanguage);
    if (openGraphTitle) openGraphTitle.content = ui("pageTitle", safeLanguage);
    if (openGraphDescription) openGraphDescription.content = ui("pageDescription", safeLanguage);
    if (openGraphLocale) openGraphLocale.content = { en: "en_US", fr: "fr_FR", ar: "ar_AR" }[safeLanguage];
    if (twitterTitle) twitterTitle.content = ui("pageTitle", safeLanguage);
    if (twitterDescription) twitterDescription.content = ui("pageDescription", safeLanguage);

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      const key = element.getAttribute("data-i18n");
      const text = ui(key, safeLanguage);
      if (text) element.innerHTML = text;
      else element.hidden = true;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (element) {
      const key = element.getAttribute("data-i18n-aria");
      const text = ui(key, safeLanguage);
      if (text) element.setAttribute("aria-label", text);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
      const key = element.getAttribute("data-i18n-placeholder");
      const text = ui(key, safeLanguage);
      if (text) element.setAttribute("placeholder", text);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (element) {
      const key = element.getAttribute("data-i18n-alt");
      const text = ui(key, safeLanguage);
      if (text) element.setAttribute("alt", text);
    });

    document.querySelectorAll(".lang-btn").forEach(function (button) {
      const active = button.getAttribute("data-lang") === safeLanguage;
      button.setAttribute("aria-pressed", active ? "true" : "false");
      button.classList.toggle("bg-palestinian-red", active);
      button.classList.toggle("text-light-on-primary", active);
    });

    const mobileButton = document.getElementById("mobile-menu-button");
    if (mobileButton) {
      const isOpen = mobileButton.getAttribute("aria-expanded") === "true";
      mobileButton.setAttribute("aria-label", isOpen ? ui("closeMenu", safeLanguage) : ui("openMenu", safeLanguage));
    }

    renderProjects(safeLanguage);
    renderSkills(safeLanguage);
    renderArticleData(safeLanguage);
    renderActivityData(safeLanguage);
    renderCertificationsData(safeLanguage);
    renderLearningJourney(safeLanguage);
    updateThemeControl();

    try {
      localStorage.setItem("hs_modern_language", safeLanguage);
    } catch (_) {}
  }

  function applyTheme(isDark) {
    html.classList.toggle("dark", isDark);
    try {
      localStorage.setItem("hs_modern_theme", isDark ? "dark" : "light");
    } catch (_) {}
    updateThemeControl();
  }

  function updateThemeControl() {
    const button = document.getElementById("theme-toggle");
    const icon = document.getElementById("theme-icon");
    if (!button) return;
    const isDark = html.classList.contains("dark");
    const language = supportedLanguages.includes(html.lang) ? html.lang : getLanguage();
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = isDark ? "#171717" : "#F3EEE3";
    button.setAttribute("aria-label", isDark ? ui("themeLight", language) : ui("themeDark", language));
    button.setAttribute("aria-pressed", isDark ? "true" : "false");
    if (icon) icon.textContent = isDark ? "light_mode" : "dark_mode";
  }

  function renderProjects(language) {
    const container = document.getElementById("projects-grid");
    if (!container) return;

    const activeFilter = container.getAttribute("data-active-filter") || "all";
    const published = (content.projects || []).filter(function (project) {
      return project.status === "published";
    });

    container.innerHTML = published.map(function (project) {
      if (activeFilter !== "all" && project.category !== activeFilter) return "";
      const localizedTitle = localized(project.titles, language);
      const localizedSummary = localized(project.summaries, language);
      if (!localizedTitle || !localizedSummary) return "";
      const title = escapeHtml(localizedTitle);
      const summary = escapeHtml(localizedSummary);
      const teamLabel = project.teamProject ? ui("teamProject", language) : ui("individualProject", language);
      const technologies = (project.technologies || []).map(function (technology) {
        return '<span class="px-2.5 py-0.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container-highest border border-light-outline dark:border-dark-outline font-label text-label-sm">' + escapeHtml(technology) + "</span>";
      }).join("");

      const metricItems = (project.metrics || []).map(function (metric) {
        const metricLabel = metric.key === "accuracy" ? ui("accuracyLabel", language) : ui("churnF1Label", language);
        return '<span class="block">' + escapeHtml(metricLabel) + ": " + escapeHtml(metric.value) + "</span>";
      }).join("");

      return [
        '<article class="project-card theme-surface h-full rounded-card bg-light-surface-container-low/90 dark:bg-dark-surface-container/75 backdrop-blur-md border border-light-outline dark:border-dark-outline shadow-[0_14px_40px_rgba(0,0,0,0.06)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col">',
        projectArtwork(project.id, language),
        '<div class="p-gutter-lg pt-gutter-md flex flex-col gap-gutter-sm"><h3 class="font-headline text-headline-sm">' + title + "</h3>",
        '<p class="font-body text-body-sm text-light-surface-muted dark:text-dark-surface-muted">' + summary + "</p>",
        '<div class="flex flex-wrap gap-1.5 pt-1">' + technologies + "</div>",
        metricItems ? '<div class="mt-1 rounded-lg border border-light-outline-subtle dark:border-dark-outline-subtle p-3 font-headline text-body-sm">' + metricItems + "</div>" : "",
        '</div>',
        '<footer class="mt-auto px-gutter-lg py-gutter-md border-t border-light-outline-subtle dark:border-dark-outline-subtle flex items-center justify-between gap-2">',
        '<span class="font-label text-label-sm text-light-surface-muted dark:text-dark-surface-muted">' + escapeHtml(teamLabel) + "</span>",
        '<button type="button" class="project-details-button inline-flex items-center gap-1 font-label text-label-md hover:text-palestinian-red transition-colors" data-project-id="' + escapeHtml(project.id) + '" aria-haspopup="dialog">' + escapeHtml(ui("viewDetails", language)) + "</button>",
        "</footer></article>"
      ].join("");
    }).join("");

    document.querySelectorAll(".project-details-button").forEach(function (button) {
      button.addEventListener("click", function () {
        openProjectDetails(button.getAttribute("data-project-id"), language);
      });
    });
  }

  function projectArtwork(projectId, language) {
    const artworkByProject = {
      "videomind-ai": '<svg viewBox="0 0 480 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="22" y="23" width="104" height="134" rx="18" fill="#22252A" stroke="#F3EEE3" stroke-opacity=".22"/><path d="M66 70v40l34-20z" fill="#D92D3A"/><path d="M43 132h62" stroke="#F3EEE3" stroke-opacity=".28" stroke-width="3"/><path d="M153 56h275M153 91h226M153 126h244" stroke="#F3EEE3" stroke-opacity=".18" stroke-width="8" stroke-linecap="round"/><path d="M153 56h72M153 91h132M153 126h96" stroke="#007A3D" stroke-width="8" stroke-linecap="round"/><path d="M160 35v108m59-108v108m59-108v108m59-108v108m59-108v108" stroke="#F3EEE3" stroke-opacity=".12" stroke-dasharray="2 7"/><path d="M153 152h275" stroke="#D92D3A" stroke-width="3" stroke-linecap="round"/><circle cx="281" cy="152" r="7" fill="#D92D3A" stroke="#F3EEE3" stroke-width="2"/></svg>',
      "anti-ransomware-response-agent": '<svg viewBox="0 0 480 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M66 90h346" stroke="#F3EEE3" stroke-opacity=".2" stroke-width="3" stroke-dasharray="5 7"/><circle cx="84" cy="90" r="27" fill="#22252A" stroke="#D92D3A" stroke-width="3"/><path d="M84 75l13 6v11c0 10-7 17-13 20-7-3-13-10-13-20V81z" fill="none" stroke="#F3EEE3" stroke-width="2"/><circle cx="198" cy="90" r="27" fill="#22252A" stroke="#007A3D" stroke-width="3"/><circle cx="198" cy="90" r="8" fill="#007A3D"/><path d="M190 90h16m-8-8v16" stroke="#F3EEE3" stroke-width="2"/><path d="M312 90h45" stroke="#007A3D" stroke-width="4"/><circle cx="376" cy="90" r="27" fill="#22252A" stroke="#F3EEE3" stroke-opacity=".55" stroke-width="3"/><path d="M364 90l8 8 16-18" fill="none" stroke="#007A3D" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="84" cy="90" r="39" fill="none" stroke="#D92D3A" stroke-opacity=".17" stroke-width="2"/><path d="M84 139v13m-13 0h26" stroke="#F3EEE3" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/></svg>',
      "customer-churn-prediction": '<svg viewBox="0 0 480 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="#F3EEE3" fill-opacity=".72"><circle cx="68" cy="52" r="7"/><circle cx="93" cy="76" r="5"/><circle cx="57" cy="105" r="6"/><circle cx="105" cy="128" r="8"/><circle cx="133" cy="54" r="5"/><circle cx="145" cy="100" r="7"/><circle cx="86" cy="145" r="4"/></g><g fill="#D92D3A"><circle cx="112" cy="45" r="5"/><circle cx="72" cy="132" r="4"/><circle cx="151" cy="137" r="5"/></g><path d="M174 90h78" stroke="#007A3D" stroke-width="3" stroke-dasharray="5 7"/><rect x="256" y="48" width="94" height="84" rx="18" fill="#22252A" stroke="#F3EEE3" stroke-opacity=".28" stroke-width="2"/><path d="M279 105l14-17 13 9 23-28" fill="none" stroke="#007A3D" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M372 66h56m-56 24h41m-41 24h50" stroke="#F3EEE3" stroke-opacity=".2" stroke-width="7" stroke-linecap="round"/><path d="M353 90h15" stroke="#D92D3A" stroke-width="3"/></svg>'
    };
    const art = artworkByProject[projectId] ||
      '<svg viewBox="0 0 480 180" aria-hidden="true"><path d="M56 90h368" stroke="#F3EEE3" stroke-opacity=".2" stroke-width="3"/><circle cx="92" cy="90" r="22" fill="#22252A" stroke="#D92D3A" stroke-width="3"/><circle cx="240" cy="90" r="22" fill="#22252A" stroke="#007A3D" stroke-width="3"/><circle cx="388" cy="90" r="22" fill="#22252A" stroke="#F3EEE3" stroke-opacity=".5" stroke-width="3"/></svg>';
    return '<figure class="project-visual project-visual--' + escapeHtml(projectId) + '"><div class="project-art" aria-hidden="true">' + art +
      '</div><figcaption>' + escapeHtml(ui("artworkDisclaimer", language)) + "</figcaption></figure>";
  }

  function renderSkills(language) {
    const container = document.getElementById("skills-grid");
    if (!container) return;
    container.innerHTML = (content.skills || []).map(function (group) {
      const title = ui(group.key, language);
      const availableItems = (group.items || []).filter(function (item) {
        return Boolean(localized(item, language));
      });
      if (!title || !availableItems.length) return "";
      const items = availableItems.map(function (item) {
        return '<span class="skill-chip">' + escapeHtml(localized(item, language)) + "</span>";
      }).join("");
      return '<article class="skill-card theme-surface"><span class="material-symbols-outlined skill-icon" aria-hidden="true">' +
        escapeHtml(group.icon || "circle") + '</span><h3 class="font-headline text-title-md">' + escapeHtml(title) +
        '</h3><div class="skill-list">' + items + "</div></article>";
    }).join("");
  }

  function safeProjectUrl(rawUrl) {
    if (typeof rawUrl !== "string" || !rawUrl.trim()) return null;
    try {
      const url = new URL(rawUrl, document.baseURI);
      if (url.username || url.password ||
          (url.protocol !== "https:" && url.protocol !== "http:")) return null;
      return { href: url.href, external: url.origin !== window.location.origin };
    } catch (error) {
      return null;
    }
  }

  function openProjectDetails(projectId, language) {
    const project = (content.projects || []).find(function (item) { return item.id === projectId; });
    if (!project) return;

    let dialog = document.getElementById("project-dialog");
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "project-dialog";
      dialog.className = "project-dialog";
      dialog.setAttribute("aria-labelledby", "project-dialog-title");
      dialog.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          event.preventDefault();
          dialog.close();
        }
      });
      dialog.addEventListener("close", function () {
        if (dialogOpener && typeof dialogOpener.focus === "function") dialogOpener.focus();
        dialogOpener = null;
      });
      document.body.appendChild(dialog);
    }

    const detail = function (labelKey, value) {
      if (!value) return "";
      const translated = localized(value, language);
      if (!translated) return "";
      return "<div><h3 class=\"font-headline text-title-md\">" + escapeHtml(ui(labelKey, language)) + '</h3><p class="font-body text-body-sm text-light-surface-muted dark:text-dark-surface-muted mt-1">' + escapeHtml(translated) + "</p></div>";
    };

    const repositoryUrl = safeProjectUrl(project.repository);
    const demoUrl = safeProjectUrl(project.demoUrl);
    const hasDemoUrl = project.demoUrl !== undefined && project.demoUrl !== null &&
      !(typeof project.demoUrl === "string" && !project.demoUrl.trim());
    if (hasDemoUrl && !demoUrl) {
      console.warn("Ignoring an invalid project demo URL.", project.id);
    }
    const externalAttributes = function (link) {
      return link.external ? ' target="_blank" rel="noopener noreferrer"' : "";
    };
    const links = [
      repositoryUrl
        ? '<a href="' + escapeHtml(repositoryUrl.href) + '"' + externalAttributes(repositoryUrl) +
          ' class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-palestinian-red text-white font-label text-label-md transition-colors hover:bg-palestinian-red/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-palestinian-red">' +
          '<span class="material-symbols-outlined" aria-hidden="true">code</span>' +
          escapeHtml(ui("repositoryLabel", language)) + "</a>"
        : "",
      demoUrl
        ? '<a href="' + escapeHtml(demoUrl.href) + '"' + externalAttributes(demoUrl) +
          ' class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-palestinian-green text-light-on-secondary font-label text-label-md transition-colors hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-palestinian-green">' +
          '<span class="material-symbols-outlined" aria-hidden="true">open_in_new</span>' +
          escapeHtml(ui("demoLabel", language)) + "</a>"
        : ""
    ].join("");

    dialog.innerHTML =
      '<div class="p-gutter-lg"><div class="flex items-start justify-between gap-4"><h2 id="project-dialog-title" class="font-headline text-headline-md">' + escapeHtml(localized(project.titles, language)) + '</h2>' +
      '<button type="button" class="dialog-close inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline dark:border-dark-outline" aria-label="' + escapeHtml(ui("closeDetails", language)) + '"><span class="material-symbols-outlined" aria-hidden="true">close</span></button></div>' +
      '<div class="mt-gutter-lg flex flex-col gap-gutter-md">' +
      detail("contributionLabel", project.contribution) +
      detail("problemLabel", project.problem) +
      detail("solutionLabel", project.solution) +
      detail("approachLabel", project.technicalApproach) +
      detail("architectureLabel", project.architecture) +
      detail("resultsLabel", project.results) +
      '<div class="flex flex-wrap gap-1.5">' + (project.technologies || []).map(function (item) { return '<span class="px-2.5 py-0.5 rounded-full border border-light-outline dark:border-dark-outline text-label-sm">' + escapeHtml(item) + "</span>"; }).join("") + "</div>" +
      '<div class="flex flex-wrap gap-2 pt-2">' + links + "</div></div></div>";

    dialog.querySelector(".dialog-close").addEventListener("click", function () { dialog.close(); });
    dialog.onclick = function (event) {
      if (event.target === dialog) dialog.close();
    };
    dialogOpener = document.activeElement;
    if (typeof dialog.showModal === "function") dialog.showModal();
  }

  function setupMobileNavigation() {
    const button = document.getElementById("mobile-menu-button");
    const menu = document.getElementById("mobile-navigation");
    if (!button || !menu) return;
    const language = getLanguage();

    button.setAttribute("aria-label", ui("openMenu", language));
    button.setAttribute("aria-expanded", "false");

    function closeMenu() {
      menu.hidden = true;
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", ui("openMenu", getLanguage()));
    }

    button.addEventListener("click", function () {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeMenu();
      } else {
        menu.hidden = false;
        button.setAttribute("aria-expanded", "true");
        button.setAttribute("aria-label", ui("closeMenu", getLanguage()));
      }
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
        closeMenu();
        button.focus();
      }
    });
  }

  function setupFilters() {
    const container = document.getElementById("projects-grid");
    if (!container) return;
    document.querySelectorAll(".proj-filter").forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-filter") === "all" ? "true" : "false");
      button.addEventListener("click", function () {
        const filter = button.getAttribute("data-filter");
        container.setAttribute("data-active-filter", filter);
        document.querySelectorAll(".proj-filter").forEach(function (item) {
          const active = item === button;
          item.classList.toggle("bg-palestinian-red", active);
          item.classList.toggle("text-light-on-primary", active);
          item.setAttribute("aria-pressed", active ? "true" : "false");
        });
        renderProjects(getLanguage());
      });
    });
  }

  function setupScrollEnhancements() {
    if (typeof window.IntersectionObserver !== "function") return;

    const revealTargets = Array.from(document.querySelectorAll("[data-reveal]"));
    if (revealTargets.length && !motionQuery.matches) {
      html.classList.add("has-scroll-reveal");
      const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.08 });
      revealTargets.forEach(function (target) { revealObserver.observe(target); });
    }

    const navLinks = Array.from(document.querySelectorAll(".site-header nav a[href^='#']"));
    const navTargets = navLinks.map(function (link) {
      return document.getElementById(link.getAttribute("href").slice(1));
    }).filter(Boolean);
    if (!navTargets.length) return;

    function updateActiveNavigation() {
      const activationLine = Math.round(window.innerHeight * 0.34);
      const aboutTop = document.getElementById("about").getBoundingClientRect().top;
      let activeTarget = null;
      navTargets.forEach(function (target) {
        const targetTop = target.getBoundingClientRect().top;
        if (target.id === "skills" && Math.abs(targetTop - aboutTop) < 8) return;
        if (targetTop <= activationLine) activeTarget = target;
      });
      navLinks.forEach(function (link) {
        if (activeTarget && link.getAttribute("href") === "#" + activeTarget.id) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    let updateScheduled = false;
    function scheduleNavigationUpdate() {
      if (updateScheduled) return;
      updateScheduled = true;
      window.requestAnimationFrame(function () {
        updateScheduled = false;
        updateActiveNavigation();
      });
    }
    window.addEventListener("scroll", scheduleNavigationUpdate, { passive: true });
    window.addEventListener("resize", scheduleNavigationUpdate);
    updateActiveNavigation();
  }

  const journalCategories = [
    { id: "artificial-intelligence", key: "journalCategoryAi" },
    { id: "machine-learning", key: "journalCategoryMl" },
    { id: "data-science", key: "journalCategoryData" },
    { id: "ai-agents", key: "journalCategoryAgents" },
    { id: "software-engineering", key: "journalCategoryEngineering" },
    { id: "project-experiences", key: "journalCategoryProjects" },
    { id: "learning-notes", key: "journalCategoryLearning" }
  ];

  function getJournalCategory(category) {
    const aliases = {
      ai: "artificial-intelligence",
      ml: "machine-learning",
      data: "data-science",
      agents: "ai-agents",
      engineering: "software-engineering",
      projects: "project-experiences",
      learning: "learning-notes"
    };
    const categoryId = aliases[category] || category;
    return journalCategories.find(function (item) { return item.id === categoryId; }) || null;
  }

  function journalCategoryLabel(category, language) {
    const item = getJournalCategory(category);
    return item ? ui(item.key, language) : "";
  }

  function formatArticleDate(dateValue, language) {
    if (typeof dateValue !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) return "";
    const date = new Date(dateValue + "T12:00:00Z");
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== dateValue) return "";
    const locales = { en: "en-US", fr: "fr-FR", ar: "ar" };
    return new Intl.DateTimeFormat(locales[language] || locales.en, {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC"
    }).format(date);
  }

  function articleReadingMinutes(article, markdown) {
    const configured = article.readingTime;
    const configuredValue = typeof configured === "number"
      ? configured
      : Number(configured && (configured[journalState.language] || configured.en));
    if (Number.isFinite(configuredValue) && configuredValue > 0) return Math.ceil(configuredValue);
    const words = markdown.replace(/```[\s\S]*?```/g, " ").trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 220));
  }

  function formatArticleReadingTime(article, markdown, language) {
    const locales = { en: "en-US", fr: "fr-FR", ar: "ar" };
    const rawMinutes = articleReadingMinutes(article, markdown);
    const minutes = new Intl.NumberFormat(locales[language] || locales.en).format(rawMinutes);
    const label = language === "ar" && rawMinutes > 1
      ? ui("journalReadingMinutesPlural", language)
      : ui("journalReadingMinutes", language);
    return minutes + " " + label;
  }

  function articleTranslationOrder(article, language) {
    const translations = article.translations || {};
    return [language, "en", "fr", "ar"].filter(function (item, index, list) {
      return list.indexOf(item) === index && translations[item];
    }).map(function (item) { return translations[item]; });
  }

  async function loadJournalArticle(article, language) {
    if (!article || typeof article.id !== "string" || !article.id.trim() ||
        typeof article.slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug) ||
        !getJournalCategory(article.category) || !formatArticleDate(article.publicationDate, language)) {
      console.error("Skipping a published article with incomplete or invalid metadata.", article && article.id);
      return null;
    }
    const translations = articleTranslationOrder(article, language);
    for (const translation of translations) {
      if (!translation || typeof translation.title !== "string" || !translation.title.trim() ||
          typeof translation.excerpt !== "string" || !translation.excerpt.trim()) continue;
      try {
        let markdown = typeof translation.markdown === "string" ? translation.markdown : "";
        let baseUrl = document.baseURI;
        if (typeof translation.markdownFile === "string" && translation.markdownFile.trim()) {
          const markdownUrl = new URL(translation.markdownFile, document.baseURI);
          const articlesRoot = new URL("./content/articles/" + article.slug + "/", document.baseURI);
          if (markdownUrl.origin !== window.location.origin ||
              markdownUrl.username || markdownUrl.password ||
              !markdownUrl.pathname.startsWith(articlesRoot.pathname)) {
            throw new Error("Article Markdown must be loaded from the local content/articles directory.");
          }
          baseUrl = markdownUrl.href;
          if (!markdownCache.has(markdownUrl.href)) {
            markdownCache.set(markdownUrl.href, fetch(markdownUrl.href, { credentials: "same-origin" }).then(function (response) {
              if (!response.ok) throw new Error("Markdown request failed with HTTP " + response.status + ".");
              return response.text();
            }).catch(function (error) {
              markdownCache.delete(markdownUrl.href);
              throw error;
            }));
          }
          markdown = await markdownCache.get(markdownUrl.href);
        }
        if (!markdown.trim()) continue;
        return {
          record: article,
          translation: translation,
          markdown: markdown,
          html: renderMarkdown(markdown, baseUrl),
          baseUrl: baseUrl
        };
      } catch (error) {
        console.error("Could not load Markdown for article " + (article.slug || article.id || "unknown") + ".", error);
      }
    }
    console.error("Skipping published article without a complete translated title, excerpt, and body.", article.id);
    return null;
  }

  function articleTags(article, language) {
    return (Array.isArray(article.tags) ? article.tags : []).map(function (tag) {
      return localized(tag, language);
    }).filter(Boolean);
  }

  function safeCoverImage(article) {
    if (typeof article.coverImage !== "string" || !article.coverImage.trim()) return "";
    try {
      const coverUrl = new URL(article.coverImage, document.baseURI);
      return isAllowedArticlePath(coverUrl) ? coverUrl.href : "";
    } catch (error) {
      return "";
    }
  }

  function renderJournalCard(article, featured) {
    const record = article.record;
    if (typeof record.slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.slug)) return "";
    const title = article.translation.title.trim();
    const category = journalCategoryLabel(record.category, journalState.language);
    const dateLabel = formatArticleDate(record.publicationDate, journalState.language);
    const readingTime = formatArticleReadingTime(record, article.markdown, journalState.language);
    const tags = articleTags(record, journalState.language);
    const coverUrl = safeCoverImage(record);
    const cover = coverUrl
      ? '<img src="' + escapeHtml(coverUrl) + '" alt="' + escapeHtml(article.translation.coverAlt || title) + '" class="w-full h-52 object-cover rounded-xl" loading="lazy">'
      : "";
    const details = [category, dateLabel, readingTime].filter(Boolean);
    const tagMarkup = tags.map(function (tag) {
      return '<span class="px-2.5 py-1 rounded-full border border-light-outline dark:border-dark-outline text-label-sm">' + escapeHtml(tag) + "</span>";
    }).join("");
    const excerpt = article.translation.excerpt
      ? '<p class="font-body text-body-sm text-light-surface-muted dark:text-dark-surface-muted">' + escapeHtml(article.translation.excerpt) + "</p>"
      : "";
    const featuredBadge = featured
      ? '<span class="inline-flex w-fit rounded-full bg-palestinian-red/15 px-3 py-1 font-label text-label-sm">' + escapeHtml(ui("journalFeatured", journalState.language)) + "</span>"
      : "";
    const cardClass = featured
      ? "journal-card journal-featured rounded-card border border-light-outline dark:border-dark-outline bg-light-surface-container-low dark:bg-dark-surface-container p-gutter-lg lg:p-gutter-xl"
      : "journal-card rounded-card border border-light-outline dark:border-dark-outline bg-light-surface-container-low/90 dark:bg-dark-surface-container/75 p-gutter-lg";
    return '<article class="' + cardClass + '">' + cover +
      '<div class="' + (cover ? "mt-gutter-md " : "") + 'flex flex-col gap-gutter-sm">' + featuredBadge +
      '<p class="font-label text-label-sm text-light-surface-muted dark:text-dark-surface-muted">' + details.map(escapeHtml).join(" · ") + "</p>" +
      '<h3 class="font-headline ' + (featured ? "text-headline-md" : "text-headline-sm") + '">' +
      '<a class="hover:text-palestinian-red" href="#journal/' + encodeURIComponent(record.slug) + '" aria-label="' +
      escapeHtml(ui("journalReadArticle", journalState.language) + ": " + title) + '">' + escapeHtml(title) + "</a></h3>" +
      excerpt + (tagMarkup ? '<div class="flex flex-wrap gap-1.5">' + tagMarkup + "</div>" : "") +
      '<a class="inline-flex w-fit items-center gap-2 rounded-full border border-light-outline dark:border-dark-outline px-4 py-2 font-label text-label-md hover:border-palestinian-red" href="#journal/' +
      encodeURIComponent(record.slug) + '">' + escapeHtml(ui("journalReadArticle", journalState.language)) + "</a></div></article>";
  }

  function renderJournalCategories(language) {
    const container = document.getElementById("journal-categories");
    if (!container) return;
    const available = journalCategories.filter(function (category) {
      return journalState.articles.some(function (article) { return getJournalCategory(article.record.category) === category; });
    });
    const options = [{ id: "all", key: "journalCategoryAll" }].concat(available);
    container.innerHTML = options.map(function (category) {
      const active = journalState.category === category.id;
      return '<button type="button" class="journal-filter rounded-full border border-light-outline dark:border-dark-outline px-4 py-2 font-label text-label-sm transition-colors ' +
        (active ? "bg-palestinian-red text-light-on-primary" : "bg-light-surface dark:bg-dark-surface-container") +
        '" data-category="' + escapeHtml(category.id) + '" aria-pressed="' + (active ? "true" : "false") + '">' +
        escapeHtml(ui(category.key, language)) + "</button>";
    }).join("");
    container.querySelectorAll(".journal-filter").forEach(function (button) {
      button.addEventListener("click", function () {
        journalState.category = button.getAttribute("data-category") || "all";
        container.querySelectorAll(".journal-filter").forEach(function (item) {
          const selected = item === button;
          item.setAttribute("aria-pressed", selected ? "true" : "false");
          item.classList.toggle("bg-palestinian-red", selected);
          item.classList.toggle("text-light-on-primary", selected);
          item.classList.toggle("bg-light-surface", !selected);
          item.classList.toggle("dark:bg-dark-surface-container", !selected);
        });
        renderJournalList(language);
      });
    });
  }

  function renderJournalList(language) {
    const search = document.getElementById("journal-search");
    const query = search ? search.value.trim().toLocaleLowerCase(language) : "";
    const matching = journalState.articles.filter(function (article) {
      const categoryMatches = journalState.category === "all" ||
        getJournalCategory(article.record.category)?.id === journalState.category;
      if (!categoryMatches) return false;
      if (!query) return true;
      const searchable = [
        article.translation.title,
        article.translation.excerpt,
        journalCategoryLabel(article.record.category, language)
      ].concat(articleTags(article.record, language)).join(" ").toLocaleLowerCase(language);
      return searchable.includes(query);
    });
    const featured = matching.find(function (article) { return article.record.featured === true; });
    const featuredContainer = document.getElementById("journal-featured");
    const grid = document.getElementById("journal-grid");
    const emptyState = document.getElementById("journal-empty-state");
    const resultsEmpty = document.getElementById("journal-results-empty");
    const toolbar = document.getElementById("journal-toolbar");
    const resultStatus = document.getElementById("journal-results-status");
    if (!featuredContainer || !grid || !emptyState || !resultsEmpty || !toolbar || !resultStatus) return;

    toolbar.hidden = journalState.articles.length === 0;
    emptyState.hidden = journalState.articles.length > 0;
    featuredContainer.hidden = !featured;
    featuredContainer.innerHTML = featured ? renderJournalCard(featured, true) : "";
    grid.innerHTML = matching.filter(function (article) { return article !== featured; })
      .map(function (article) { return renderJournalCard(article, false); }).join("");
    resultsEmpty.hidden = journalState.articles.length === 0 || matching.length > 0;
    const locales = { en: "en-US", fr: "fr-FR", ar: "ar" };
    const count = new Intl.NumberFormat(locales[language] || locales.en).format(matching.length);
    resultStatus.textContent = ui("journalResultsCount", language).replace("{count}", count);
  }

  function renderJournalReader(article, language) {
    const readerContent = document.getElementById("journal-reader-content");
    if (!readerContent) return;
    const record = article.record;
    const title = article.translation.title.trim();
    const category = journalCategoryLabel(record.category, language);
    const dateLabel = formatArticleDate(record.publicationDate, language);
    const readingTime = formatArticleReadingTime(record, article.markdown, language);
    const metadata = [category, dateLabel, readingTime].filter(Boolean);
    const tags = articleTags(record, language);
    const tagMarkup = tags.length
      ? '<section class="mt-gutter-lg" aria-label="' + escapeHtml(ui("journalTags", language)) + '"><h2 class="font-label text-label-sm text-light-surface-muted dark:text-dark-surface-muted">' +
        escapeHtml(ui("journalTags", language)) + '</h2><div class="mt-2 flex flex-wrap gap-1.5">' + tags.map(function (tag) {
          return '<span class="rounded-full border border-light-outline dark:border-dark-outline px-3 py-1 text-label-sm">' + escapeHtml(tag) + "</span>";
        }).join("") + "</div></section>"
      : "";
    const coverUrl = safeCoverImage(record);
    const cover = coverUrl
      ? '<img src="' + escapeHtml(coverUrl) + '" alt="' + escapeHtml(article.translation.coverAlt || title) + '" class="mt-gutter-lg w-full max-h-[480px] object-cover rounded-card">'
      : "";
    const articleLinks = (Array.isArray(record.links) ? record.links : []).map(function (link) {
      const url = safeArticleLink(link && (link.url || link.href), document.baseURI);
      const label = localized(link && (link.label || link.title), language);
      if (!url || !label) return "";
      const external = url.external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return '<li><a href="' + escapeHtml(url.href) + '"' + external + ">" + escapeHtml(label) + "</a></li>";
    }).filter(Boolean);
    const references = articleLinks.length
      ? '<section class="mt-gutter-xl"><h2 class="font-headline text-title-lg">' + escapeHtml(ui("journalReferences", language)) +
        '</h2><ul class="mt-gutter-sm list-disc ps-6 space-y-2">' + articleLinks.join("") + "</ul></section>"
      : "";
    const related = [];
    (Array.isArray(record.relatedProjects) ? record.relatedProjects : []).forEach(function (slug) {
      const project = (content.projects || []).find(function (item) {
        return item.status === "published" && item.slug === slug;
      });
      if (!project || !localized(project.titles, language)) return;
      related.push('<a class="rounded-full border border-light-outline dark:border-dark-outline px-4 py-2 hover:border-palestinian-red" href="#projects">' +
        escapeHtml(localized(project.titles, language)) + "</a>");
    });
    (Array.isArray(record.relatedArticles) ? record.relatedArticles : []).forEach(function (slug) {
      const relatedArticle = journalState.articles.find(function (item) { return item.record.slug === slug && item.record.slug !== record.slug; });
      if (!relatedArticle) return;
      related.push('<a class="rounded-full border border-light-outline dark:border-dark-outline px-4 py-2 hover:border-palestinian-red" href="#journal/' +
        encodeURIComponent(slug) + '">' + escapeHtml(relatedArticle.translation.title) + "</a>");
    });
    const relatedMarkup = related.length
      ? '<section class="mt-gutter-xl"><h2 class="font-headline text-title-lg">' + escapeHtml(ui("journalRelated", language)) +
        '</h2><div class="mt-gutter-sm flex flex-wrap gap-2">' + related.join("") + "</div></section>"
      : "";
    readerContent.innerHTML =
      '<header class="max-w-3xl"><p class="font-label text-label-sm text-light-surface-muted dark:text-dark-surface-muted">' +
      metadata.map(escapeHtml).join(" · ") + '</p><h1 id="journal-reader-title" tabindex="-1" class="font-headline text-headline-lg sm:text-display-md mt-gutter-sm">' +
      escapeHtml(title) + '</h1>' + (article.translation.excerpt
        ? '<p class="font-body text-body-lg text-light-surface-muted dark:text-dark-surface-muted mt-gutter-md">' + escapeHtml(article.translation.excerpt) + "</p>"
        : "") + "</header>" + cover +
      '<div class="journal-prose font-body text-light-on-surface dark:text-dark-on-surface mt-gutter-xl">' + article.html + "</div>" +
      tagMarkup + references + relatedMarkup;
    readerContent.setAttribute("aria-labelledby", "journal-reader-title");
    document.title = title + " — " + ui("pageTitle", language);
  }

  function renderJournalRoute(language) {
    const section = document.getElementById("journal");
    const listView = document.getElementById("journal-list-view");
    const reader = document.getElementById("journal-reader");
    const readerContent = document.getElementById("journal-reader-content");
    if (!section || !listView || !reader || !readerContent) return;
    const match = window.location.hash.match(/^#journal\/([^/]+)$/);
    if (!match) {
      const wasReading = !reader.hidden;
      listView.hidden = false;
      reader.hidden = true;
      document.title = ui("pageTitle", language);
      if (wasReading) {
        const opener = journalState.opener;
        journalState.opener = null;
        window.requestAnimationFrame(function () {
          if (opener && opener.isConnected && !opener.closest("[hidden]")) opener.focus({ preventScroll: true });
          else document.querySelector("#journal h2")?.focus({ preventScroll: true });
        });
      }
      return;
    }

    let slug = "";
    try {
      slug = decodeURIComponent(match[1]);
    } catch (error) {
      slug = "";
    }
    const article = journalState.articles.find(function (item) { return item.record.slug === slug; });
    listView.hidden = true;
    reader.hidden = false;
    if (!article) {
      readerContent.innerHTML = '<p class="font-body text-body-md">' + escapeHtml(ui("journalNotFound", language)) + "</p>";
      readerContent.removeAttribute("aria-labelledby");
    } else {
      renderJournalReader(article, language);
    }
    window.requestAnimationFrame(function () {
      section.scrollIntoView({ block: "start", behavior: html.getAttribute("data-motion") === "reduced" ? "auto" : "smooth" });
      (readerContent.querySelector("h1") || readerContent).focus({ preventScroll: true });
    });
  }

  function setupJournal() {
    const search = document.getElementById("journal-search");
    if (search) search.addEventListener("input", function () { renderJournalList(getLanguage()); });
    document.addEventListener("click", function (event) {
      const link = event.target instanceof Element ? event.target.closest('a[href^="#journal/"]') : null;
      if (link) journalState.opener = link;
    });
    window.addEventListener("hashchange", function () { renderJournalRoute(getLanguage()); });
  }

  function renderArticleData(language) {
    const section = document.getElementById("journal");
    const container = document.getElementById("journal-grid");
    if (!section || !container) return;
    const renderVersion = ++articleRenderVersion;
    journalState.language = language;
    const seenIds = new Set();
    const seenSlugs = new Set();
    const published = (content.articles || []).filter(function (article) {
      if (!article || article.status !== "published") return false;
      if (!article.id || !article.slug || seenIds.has(article.id) || seenSlugs.has(article.slug)) {
        console.error("Skipping a published article with a missing or duplicate ID/slug.", article.id, article.slug);
        return false;
      }
      seenIds.add(article.id);
      seenSlugs.add(article.slug);
      return true;
    });

    Promise.all(published.map(function (article) { return loadJournalArticle(article, language); }))
      .then(function (articles) {
        if (renderVersion !== articleRenderVersion) return;
        journalState.articles = articles.filter(Boolean);
        const categories = journalState.articles.map(function (article) { return getJournalCategory(article.record.category); }).filter(Boolean);
        if (journalState.category !== "all" && !categories.some(function (category) { return category.id === journalState.category; })) {
          journalState.category = "all";
        }
        renderJournalCategories(language);
        renderJournalList(language);
        renderJournalRoute(language);
      })
      .catch(function (error) {
        if (renderVersion !== articleRenderVersion) return;
        journalState.articles = [];
        renderJournalList(language);
        console.error("Could not render published articles.", error);
      });
  }

  const certificationCategories = [
    { id: "artificial-intelligence-machine-learning", key: "certificationsCategoryAiMl" },
    { id: "data-science", key: "certificationsCategoryDataScience" },
    { id: "software-development", key: "certificationsCategorySoftware" },
    { id: "cloud-computing", key: "certificationsCategoryCloud" },
    { id: "iot-embedded-systems", key: "certificationsCategoryIot" },
    { id: "other-technical-training", key: "certificationsCategoryOther" }
  ];

  function getCertificationCategory(category) {
    return certificationCategories.find(function (item) { return item.id === category; }) || null;
  }

  function parseCertificationDate(value) {
    if (typeof value !== "string" || !/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(value)) return null;
    const normalized = value.length === 4 ? value + "-01-01" :
      value.length === 7 ? value + "-01" : value;
    const date = new Date(normalized + "T12:00:00Z");
    return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== normalized
      ? null
      : date;
  }

  function formatCertificationDate(value, language) {
    if (!value) return "";
    const date = parseCertificationDate(value);
    if (!date) return "";
    const locales = { en: "en-US", fr: "fr-FR", ar: "ar" };
    const options = { timeZone: "UTC", year: "numeric" };
    if (value.length > 4) options.month = "long";
    if (value.length === 10) options.day = "numeric";
    return new Intl.DateTimeFormat(locales[language] || locales.en, options).format(date);
  }

  function certificationTranslation(record, language) {
    const translations = record.translations || {};
    const complete = supportedLanguages.every(function (candidate) {
      const item = translations[candidate];
      return item && typeof item.title === "string" && item.title.trim() &&
        typeof item.issuer === "string" && item.issuer.trim() &&
        typeof item.description === "string" && item.description.trim() &&
        (!item.skills || (Array.isArray(item.skills) && item.skills.every(function (skill) {
          return typeof skill === "string";
        })));
    });
    return complete ? translations[language] : null;
  }

  function safeCredentialLink(rawUrl) {
    if (typeof rawUrl !== "string" || !rawUrl.trim()) return null;
    try {
      const url = new URL(rawUrl, document.baseURI);
      if (url.protocol !== "https:" || url.username || url.password) return null;
      return url.href;
    } catch (error) {
      return null;
    }
  }

  function safeCertificatePreview(preview) {
    if (!preview || (preview.type !== "image" && preview.type !== "pdf") ||
        typeof preview.src !== "string" || !preview.src.trim()) return null;
    try {
      const url = new URL(preview.src, document.baseURI);
      const root = preview.type === "image"
        ? new URL("./assets/images/certificates/", document.baseURI)
        : new URL("./assets/documents/certificates/", document.baseURI);
      const extension = preview.type === "pdf" ? /\.pdf$/i : /\.(?:png|jpe?g|webp|avif)$/i;
      if (url.origin !== window.location.origin || url.username || url.password ||
          !url.pathname.startsWith(root.pathname) || !extension.test(url.pathname)) return null;
      return { type: preview.type, href: url.href };
    } catch (error) {
      return null;
    }
  }

  function renderCertificationCategories(language) {
    const container = document.getElementById("certifications-categories");
    if (!container) return;
    const available = new Set(certificationState.certifications.map(function (item) { return item.record.category; }));
    const categories = certificationCategories.filter(function (item) { return available.has(item.id); });
    const buttons = [{ id: "all", key: "certificationsCategoryAll" }].concat(categories);
    container.innerHTML = buttons.map(function (category) {
      const active = certificationState.category === category.id;
      return '<button type="button" data-certification-filter="' + escapeHtml(category.id) + '" aria-pressed="' + active +
        '" class="rounded-full border px-4 py-2 font-label text-label-sm transition-colors ' +
        (active
          ? "border-palestinian-red bg-palestinian-red text-light-on-primary"
          : "border-light-outline dark:border-dark-outline hover:border-palestinian-red") + '">' +
        escapeHtml(ui(category.key, language)) + "</button>";
    }).join("");
  }

  function renderCertificationCard(item, language) {
    const record = item.record;
    const translation = item.translation;
    const category = getCertificationCategory(record.category);
    const dateLabel = formatCertificationDate(record.issueDate, language);
    const preview = safeCertificatePreview(record.preview);
    const credentialUrl = safeCredentialLink(record.credentialUrl);
    const credentialId = typeof record.credentialId === "string" ? record.credentialId.trim() : "";
    const skills = Array.isArray(translation.skills)
      ? translation.skills.filter(function (skill) { return skill.trim(); })
      : [];
    let previewMarkup = "";
    if (preview && preview.type === "image") {
      const alt = ui("certificationsViewCertificate", language) + ": " + translation.title + " — " + translation.issuer;
      previewMarkup = '<a href="' + escapeHtml(preview.href) + '" target="_blank" rel="noopener noreferrer" aria-label="' +
        escapeHtml(alt) + '" class="block overflow-hidden rounded-xl border border-light-outline dark:border-dark-outline">' +
        '<img src="' + escapeHtml(preview.href) + '" alt="' + escapeHtml(alt) +
        '" loading="lazy" class="w-full max-h-56 object-contain bg-light-surface dark:bg-dark-surface-container"></a>';
    } else if (preview && preview.type === "pdf") {
      previewMarkup = '<a href="' + escapeHtml(preview.href) +
        '" target="_blank" rel="noopener noreferrer" class="inline-flex w-fit items-center gap-2 rounded-full border border-light-outline dark:border-dark-outline px-4 py-2 font-label text-label-sm hover:border-palestinian-red">' +
        '<span class="material-symbols-outlined" aria-hidden="true">description</span>' +
        escapeHtml(ui("certificationsViewCertificate", language)) + "</a>";
    }
    return '<article role="listitem" class="certification-card theme-surface min-w-0 rounded-card border border-light-outline dark:border-dark-outline bg-light-surface-container-low/90 dark:bg-dark-surface-container/75 p-gutter-lg shadow-[0_14px_40px_rgba(0,0,0,0.06)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.35)] flex flex-col gap-gutter-md" data-certification-category="' +
      escapeHtml(record.category) + '">' +
      previewMarkup +
      '<div class="flex flex-wrap items-center justify-between gap-2"><span class="rounded-full bg-palestinian-green/10 px-3 py-1 font-label text-label-sm">' +
      escapeHtml(category ? ui(category.key, language) : "") + '</span>' +
      (dateLabel ? (record.issueDate.length === 10
        ? '<time class="font-label text-label-sm text-light-surface-muted dark:text-dark-surface-muted" datetime="' +
          escapeHtml(record.issueDate) + '">' + escapeHtml(dateLabel) + "</time>"
        : '<span class="font-label text-label-sm text-light-surface-muted dark:text-dark-surface-muted">' + escapeHtml(dateLabel) + "</span>") : "") + "</div>" +
      '<div class="min-w-0"><h3 class="font-headline text-headline-sm break-words">' + escapeHtml(translation.title.trim()) +
      '</h3><p class="font-label text-label-sm text-light-surface-muted dark:text-dark-surface-muted mt-2">' +
      escapeHtml(ui("certificationsIssuedBy", language)) + ": " + escapeHtml(translation.issuer.trim()) + "</p>" +
      '<p class="font-body text-body-sm mt-gutter-sm">' + escapeHtml(translation.description.trim()) + "</p>" +
      (skills.length ? '<div class="mt-gutter-sm"><h4 class="font-label text-label-sm text-light-surface-muted dark:text-dark-surface-muted">' +
        escapeHtml(ui("certificationsSkills", language)) + '</h4><ul class="mt-2 flex flex-wrap gap-2">' +
        skills.map(function (skill) {
          return '<li class="rounded-full border border-light-outline dark:border-dark-outline px-3 py-1 font-label text-label-sm break-words">' +
            escapeHtml(skill.trim()) + "</li>";
        }).join("") + "</ul></div>" : "") +
      (credentialId ? '<p class="font-label text-label-sm text-light-surface-muted dark:text-dark-surface-muted mt-2 break-all"><strong>' +
        escapeHtml(ui("certificationsCredentialId", language)) + ":</strong> " + escapeHtml(credentialId) + "</p>" : "") +
      '</div>' + (credentialUrl
        ? '<a href="' + escapeHtml(credentialUrl) + '" target="_blank" rel="noopener noreferrer" class="inline-flex w-fit items-center gap-2 rounded-full border border-light-outline dark:border-dark-outline px-4 py-2 font-label text-label-sm hover:border-palestinian-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-palestinian-red">' +
          escapeHtml(ui("certificationsViewCredential", language)) +
          '<span class="material-symbols-outlined" aria-hidden="true">open_in_new</span></a>'
        : "") + "</article>";
  }

  function renderCertificationsList(language) {
    const toolbar = document.getElementById("certifications-toolbar");
    const emptyState = document.getElementById("certifications-empty-state");
    const noResults = document.getElementById("certifications-results-empty");
    const count = document.getElementById("certifications-results-count");
    const status = document.getElementById("certifications-results-status");
    const container = document.getElementById("certifications-grid");
    if (!toolbar || !emptyState || !noResults || !count || !status || !container) return;
    const matching = certificationState.certifications.filter(function (item) {
      return certificationState.category === "all" || item.record.category === certificationState.category;
    });
    const locale = { en: "en-US", fr: "fr-FR", ar: "ar" }[language] || "en-US";
    const number = new Intl.NumberFormat(locale).format(matching.length);
    const countText = ui("certificationsResultsCount", language).replace("{count}", number);
    toolbar.hidden = certificationState.certifications.length === 0;
    emptyState.hidden = certificationState.certifications.length > 0;
    noResults.hidden = certificationState.certifications.length === 0 || matching.length > 0;
    count.textContent = countText;
    status.textContent = countText;
    container.innerHTML = matching.map(function (item) { return renderCertificationCard(item, language); }).join("");
  }

  function renderCertificationsData(language) {
    const categories = document.getElementById("certifications-categories");
    if (!categories) return;
    certificationState.language = language;
    const seenIds = new Set();
    const seenSlugs = new Set();
    certificationState.certifications = (Array.isArray(content.certifications) ? content.certifications : [])
      .filter(function (record) {
        if (!record || record.status !== "published") return false;
        if (record.verified !== true) {
          console.error("Skipping a published certification that is not explicitly verified.", record.id);
          return false;
        }
        if (typeof record.id !== "string" || !record.id.trim() ||
            typeof record.slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.slug) ||
            seenIds.has(record.id) || seenSlugs.has(record.slug) ||
            !getCertificationCategory(record.category) ||
            (record.issueDate !== null && record.issueDate !== undefined && !parseCertificationDate(record.issueDate))) {
          console.error("Skipping a published certification with incomplete or invalid metadata.", record.id);
          return false;
        }
        seenIds.add(record.id);
        seenSlugs.add(record.slug);
        if (record.credentialUrl && !safeCredentialLink(record.credentialUrl)) {
          console.warn("Ignoring an invalid certification credential URL.", record.id);
        }
        if (record.credentialId !== undefined && record.credentialId !== null &&
            typeof record.credentialId !== "string") {
          console.warn("Ignoring an invalid certification credential ID.", record.id);
        }
        if (record.preview && !safeCertificatePreview(record.preview)) {
          console.warn("Ignoring an invalid certification preview.", record.id);
        }
        return true;
      })
      .map(function (record) {
        const translation = certificationTranslation(record, language);
        if (!translation) {
          console.error("Skipping a published certification without complete English, French, and Arabic content.", record.id);
          return null;
        }
        return { record: record, translation: translation };
      })
      .filter(Boolean)
      .sort(function (a, b) { return String(b.record.issueDate || "").localeCompare(String(a.record.issueDate || "")); });

    if (certificationState.category !== "all" &&
        !certificationState.certifications.some(function (item) { return item.record.category === certificationState.category; })) {
      certificationState.category = "all";
    }
    renderCertificationCategories(language);
    renderCertificationsList(language);
  }

  function setupCertifications() {
    const categories = document.getElementById("certifications-categories");
    if (!categories) return;
    categories.addEventListener("click", function (event) {
      const button = event.target instanceof Element ? event.target.closest("button[data-certification-filter]") : null;
      if (!button) return;
      certificationState.category = button.getAttribute("data-certification-filter") || "all";
      categories.querySelectorAll("button[data-certification-filter]").forEach(function (item) {
        const active = item === button;
        item.setAttribute("aria-pressed", active ? "true" : "false");
        item.classList.toggle("border-palestinian-red", active);
        item.classList.toggle("bg-palestinian-red", active);
        item.classList.toggle("text-light-on-primary", active);
        item.classList.toggle("border-light-outline", !active);
        item.classList.toggle("dark:border-dark-outline", !active);
      });
      renderCertificationsList(getLanguage());
    });
  }

  const activityCategories = [
    { id: "competitions-hackathons", key: "activitiesCategoryCompetitions" },
    { id: "competition-achievement", key: "activitiesCategoryAchievement" },
    { id: "workshops-events", key: "activitiesCategoryWorkshops" },
    { id: "student-initiatives", key: "activitiesCategoryInitiatives" },
    { id: "volunteering", key: "activitiesCategoryVolunteering" },
    { id: "collaborative-experiences", key: "activitiesCategoryCollaborative" }
  ];

  function getActivityCategory(category) {
    return activityCategories.find(function (item) { return item.id === category; }) || null;
  }

  function parseActivityDate(value) {
    if (typeof value !== "string" || !/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(value)) return null;
    const normalized = value.length === 4 ? value + "-01-01" :
      value.length === 7 ? value + "-01" : value;
    const date = new Date(normalized + "T12:00:00Z");
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== normalized) return null;
    return date;
  }

  function activityDateRange(value) {
    const startValue = typeof value === "string" ? value : value && value.start;
    const endValue = value && typeof value === "object" && value.end ? value.end : startValue;
    const start = parseActivityDate(startValue);
    const end = parseActivityDate(endValue);
    if (!start || !end || end < start) return null;
    return { start: start, end: end, startValue: startValue, endValue: endValue };
  }

  function formatActivityDate(value, language) {
    const range = activityDateRange(value);
    if (!range) return "";
    const locales = { en: "en-US", fr: "fr-FR", ar: "ar" };
    const options = { year: "numeric", timeZone: "UTC" };
    const startValue = range.startValue;
    if (startValue.length > 4) options.month = "long";
    if (startValue.length === 10) options.day = "numeric";
    const formatter = new Intl.DateTimeFormat(locales[language] || locales.en, options);
    const start = formatter.format(range.start);
    return range.startValue === range.endValue ? start : start + " – " + formatter.format(range.end);
  }

  function activityField(activity, key, language) {
    const translations = activity.translations || {};
    const order = [language].concat(supportedLanguages.filter(function (item) { return item !== language; }));
    for (const candidate of order) {
      const value = translations[candidate] && translations[candidate][key];
      if (typeof value === "string" && value.trim()) return value.trim();
    }
    const fallback = localized(activity[key], language);
    return typeof fallback === "string" ? fallback.trim() : "";
  }

  function activityTranslation(activity, language) {
    const translation = {
      title: activityField(activity, "title", language),
      description: activityField(activity, "description", language),
      role: activityField(activity, "role", language),
      contribution: activityField(activity, "contribution", language),
      lessonsLearned: activityField(activity, "lessonsLearned", language)
    };
    return translation.title && translation.description ? translation : null;
  }

  function safeActivityImage(rawPath) {
    if (typeof rawPath !== "string" || !rawPath.trim()) return "";
    try {
      const image = new URL(rawPath, document.baseURI);
      const activityImages = new URL("./assets/images/activities/", document.baseURI);
      return !image.username && !image.password && image.origin === window.location.origin &&
        image.pathname.startsWith(activityImages.pathname) ? image.href : "";
    } catch (error) {
      return "";
    }
  }

  function safeActivityLink(rawUrl) {
    if (typeof rawUrl !== "string" || !rawUrl.trim()) return null;
    try {
      const url = new URL(rawUrl, document.baseURI);
      if (url.username || url.password || (url.protocol !== "https:" && url.protocol !== "http:")) return null;
      return { href: url.href, external: url.origin !== window.location.origin };
    } catch (error) {
      return null;
    }
  }

  function activityPhotoMarkup(photo, activity, language, detail) {
    const src = safeActivityImage(photo && photo.src);
    if (!src) return "";
    const alt = localized(photo.alt, language) || activity.translation.title;
    const caption = localized(photo.caption, language);
    return '<figure class="min-w-0">' +
      '<img data-activity-image src="' + escapeHtml(src) + '" alt="' + escapeHtml(alt) + '" loading="lazy" class="w-full ' +
      (detail ? "max-h-[440px]" : "h-44") + ' object-cover rounded-xl border border-light-outline dark:border-dark-outline">' +
      (detail && caption ? '<figcaption class="font-body text-body-sm text-light-surface-muted dark:text-dark-surface-muted mt-2">' + escapeHtml(caption) + "</figcaption>" : "") +
      "</figure>";
  }

  function setupActivityImages() {
    document.querySelectorAll("#activities img[data-activity-image]").forEach(function (image) {
      image.addEventListener("error", function () {
        const figure = image.closest("figure");
        if (!figure) return;
        const cardMedia = figure.closest(".activity-card-media");
        const gallery = figure.closest("#activity-detail-content section[aria-label]");
        figure.remove();
        if (cardMedia && !cardMedia.querySelector("figure")) cardMedia.remove();
        if (gallery && !gallery.querySelector("figure")) gallery.remove();
      }, { once: true });
    });
  }

  function renderActivityCategories(language) {
    const container = document.getElementById("activities-categories");
    if (!container) return;
    const available = new Set(activityState.activities.map(function (item) { return item.record.category; }));
    const categories = activityCategories.filter(function (item) { return available.has(item.id); });
    const buttons = [{ id: "all", key: "activitiesCategoryAll" }].concat(categories);
    container.innerHTML = buttons.map(function (category) {
      const active = activityState.category === category.id;
      return '<button type="button" data-activity-filter="' + escapeHtml(category.id) + '" aria-pressed="' + active +
        '" class="rounded-full border px-4 py-2 font-label text-label-sm transition-colors ' +
        (active
          ? "border-palestinian-red bg-palestinian-red text-light-on-primary"
          : "border-light-outline dark:border-dark-outline hover:border-palestinian-red") + '">' +
        escapeHtml(ui(category.key, language)) + "</button>";
    }).join("");
  }

  function renderActivityCard(activity, language) {
    const record = activity.record;
    const translation = activity.translation;
    const category = getActivityCategory(record.category);
    const dateLabel = formatActivityDate(record.date, language);
    const organization = localized(record.organization, language);
    const location = localized(record.location, language);
    const highlight = localized(record.highlight, language);
    const meta = [organization, location, translation.role].filter(Boolean);
    const photo = (Array.isArray(record.photos) ? record.photos : [])
      .map(function (item) { return activityPhotoMarkup(item, activity, language, false); })
      .find(Boolean) || "";
    return '<article role="listitem" class="activity-card journal-card theme-surface rounded-card border border-light-outline dark:border-dark-outline bg-light-surface-container-low/90 dark:bg-dark-surface-container/75 p-gutter-lg shadow-[0_14px_40px_rgba(0,0,0,0.06)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.35)] flex flex-col gap-gutter-md" data-activity-category="' +
      escapeHtml(record.category) + '">' +
      (photo ? '<div class="activity-card-media">' + photo + "</div>" : "") +
      '<div class="flex flex-wrap items-center justify-between gap-2"><div class="flex flex-wrap items-center gap-2"><span class="rounded-full bg-palestinian-green/10 px-3 py-1 font-label text-label-sm">' +
      escapeHtml(category ? ui(category.key, language) : "") + "</span>" +
      (highlight ? '<span class="rounded-full bg-palestinian-red/10 px-3 py-1 font-label text-label-sm text-palestinian-red">' + escapeHtml(highlight) + "</span>" : "") +
      "</div>" + (activity.dates.startValue.length === 10 && activity.dates.endValue.length === 10
        ? '<time class="font-label text-label-sm text-light-surface-muted dark:text-dark-surface-muted" datetime="' +
          escapeHtml(activity.dates.startValue) + '">' + escapeHtml(dateLabel) + "</time>"
        : '<span class="font-label text-label-sm text-light-surface-muted dark:text-dark-surface-muted">' + escapeHtml(dateLabel) + "</span>") + "</div>" +
      '<div><h3 class="font-headline text-headline-sm"><a class="hover:text-palestinian-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-palestinian-red" href="#activities/' +
      encodeURIComponent(record.slug) + '" aria-label="' + escapeHtml(ui("activitiesViewDetails", language) + ": " + translation.title) + '">' +
      escapeHtml(translation.title) + "</a></h3>" +
      (meta.length ? '<p class="font-label text-label-sm text-light-surface-muted dark:text-dark-surface-muted mt-2">' + meta.map(escapeHtml).join(" · ") + "</p>" : "") +
      '<p class="font-body text-body-sm mt-gutter-sm">' + escapeHtml(translation.description) + "</p>" +
      (translation.contribution ? '<p class="font-body text-body-sm text-light-surface-muted dark:text-dark-surface-muted mt-2"><strong>' +
        escapeHtml(ui("activityContributionLabel", language)) + ":</strong> " + escapeHtml(translation.contribution) + "</p>" : "") +
      '</div><a href="#activities/' + encodeURIComponent(record.slug) + '" class="inline-flex w-fit items-center gap-2 rounded-full border border-light-outline dark:border-dark-outline px-4 py-2 font-label text-label-sm hover:border-palestinian-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-palestinian-red">' +
      escapeHtml(ui("activitiesViewDetails", language)) + "</a></article>";
  }

  function renderActivityList(language) {
    const toolbar = document.getElementById("activities-toolbar");
    const emptyState = document.getElementById("activities-empty-state");
    const noResults = document.getElementById("activities-results-empty");
    const count = document.getElementById("activities-results-count");
    const status = document.getElementById("activities-results-status");
    const container = document.getElementById("activities-grid");
    if (!toolbar || !emptyState || !noResults || !count || !status || !container) return;
    const matching = activityState.activities.filter(function (activity) {
      return activityState.category === "all" || activity.record.category === activityState.category;
    });
    const number = new Intl.NumberFormat(language === "fr" ? "fr-FR" : language === "ar" ? "ar" : "en-US").format(matching.length);
    const countText = ui("activitiesResultsCount", language).replace("{count}", number);
    toolbar.hidden = activityState.activities.length === 0;
    emptyState.hidden = activityState.activities.length > 0;
    noResults.hidden = activityState.activities.length === 0 || matching.length > 0;
    count.textContent = countText;
    status.textContent = countText;
    container.innerHTML = matching.map(function (activity) { return renderActivityCard(activity, language); }).join("");
    setupActivityImages();
  }

  function activityDetailSection(label, body) {
    if (!body) return "";
    return '<section class="mt-gutter-xl"><h2 class="font-headline text-title-lg">' + escapeHtml(label) +
      '</h2><p class="font-body text-body-md text-light-on-surface dark:text-dark-on-surface mt-gutter-sm whitespace-pre-line">' +
      escapeHtml(body) + "</p></section>";
  }

  function activityRelatedMarkup(activity, language) {
    const links = [];
    (Array.isArray(activity.record.relatedProjects) ? activity.record.relatedProjects : []).forEach(function (slug) {
      const project = (content.projects || []).find(function (item) { return item.status === "published" && item.slug === slug; });
      const title = project && localized(project.titles, language);
      if (title) links.push('<a class="rounded-full border border-light-outline dark:border-dark-outline px-4 py-2 hover:border-palestinian-red" href="#projects">' + escapeHtml(title) + "</a>");
    });
    (Array.isArray(activity.record.relatedArticles) ? activity.record.relatedArticles : []).forEach(function (slug) {
      const article = (content.articles || []).find(function (item) { return item.status === "published" && item.slug === slug; });
      const translations = article && article.translations;
      const order = [language].concat(supportedLanguages.filter(function (item) { return item !== language; }));
      const translated = order.map(function (item) { return translations && translations[item]; })
        .find(function (item) { return item && typeof item.title === "string" && item.title.trim(); });
      if (translated) links.push('<a class="rounded-full border border-light-outline dark:border-dark-outline px-4 py-2 hover:border-palestinian-red" href="#journal/' +
        encodeURIComponent(slug) + '">' + escapeHtml(translated.title.trim()) + "</a>");
    });
    return links.length
      ? '<section class="mt-gutter-xl"><h2 class="font-headline text-title-lg">' + escapeHtml(ui("activitiesRelatedLabel", language)) +
        '</h2><div class="mt-gutter-sm flex flex-wrap gap-2">' + links.join("") + "</div></section>"
      : "";
  }

  function renderActivityDetail(activity, language) {
    const record = activity.record;
    const translation = activity.translation;
    const dateLabel = formatActivityDate(record.date, language);
    const organization = localized(record.organization, language);
    const location = localized(record.location, language);
    const highlight = localized(record.highlight, language);
    const category = getActivityCategory(record.category);
    const metadataFields = [
      { label: ui("activitiesOrganizationLabel", language), value: organization },
      { label: ui("activitiesLocationLabel", language), value: location },
      { label: ui("activitiesRoleLabel", language), value: translation.role }
    ].filter(function (field) { return field.value; });
    const metadata = metadataFields.length
      ? '<dl class="mt-gutter-lg grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">' + metadataFields.map(function (field) {
        return '<div><dt class="font-label text-label-sm text-light-surface-muted dark:text-dark-surface-muted">' + escapeHtml(field.label) +
          '</dt><dd class="font-body text-body-sm mt-1">' + escapeHtml(field.value) + "</dd></div>";
      }).join("") + "</dl>"
      : "";
    const photos = (Array.isArray(record.photos) ? record.photos : [])
      .map(function (photo) { return activityPhotoMarkup(photo, activity, language, true); }).filter(Boolean);
    const photoMarkup = photos.length
      ? '<section class="mt-gutter-xl" aria-label="' + escapeHtml(ui("activitiesGalleryLabel", language)) + '"><h2 class="font-headline text-title-lg">' +
        escapeHtml(ui("activitiesGalleryLabel", language)) + '</h2><div class="mt-gutter-sm grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">' + photos.join("") + "</div></section>"
      : "";
    const links = (Array.isArray(record.links) ? record.links : []).map(function (link) {
      const safeLink = safeActivityLink(link && (link.url || link.href));
      const label = localized(link && (link.label || link.title), language);
      if (!safeLink || !label) return "";
      const external = safeLink.external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return '<li><a href="' + escapeHtml(safeLink.href) + '"' + external + ' class="underline underline-offset-4 hover:text-palestinian-red">' +
        escapeHtml(label) + "</a></li>";
    }).filter(Boolean);
    const linksMarkup = links.length
      ? '<section class="mt-gutter-xl"><h2 class="font-headline text-title-lg">' + escapeHtml(ui("activitiesLinksLabel", language)) +
        '</h2><ul class="mt-gutter-sm list-disc ps-6 space-y-2">' + links.join("") + "</ul></section>"
      : "";
    const categoryLabel = category ? ui(category.key, language) : "";
    document.getElementById("activity-detail-content").innerHTML =
      '<header><p class="font-label text-label-sm text-light-surface-muted dark:text-dark-surface-muted">' +
      escapeHtml([categoryLabel, dateLabel].filter(Boolean).join(" · ")) +
      "</p>" + (highlight
        ? '<p class="inline-flex rounded-full bg-palestinian-red/10 px-3 py-1 font-label text-label-sm text-palestinian-red mt-gutter-sm">' + escapeHtml(highlight) + "</p>"
        : "") + '<h1 id="activity-detail-title" tabindex="-1" class="font-headline text-headline-lg sm:text-display-md mt-gutter-sm">' +
      escapeHtml(translation.title) + '</h1><p class="font-body text-body-lg text-light-surface-muted dark:text-dark-surface-muted mt-gutter-md">' +
      escapeHtml(translation.description) + "</p></header>" + metadata +
      activityDetailSection(ui("activityContributionLabel", language), translation.contribution) +
      activityDetailSection(ui("activityLessonsLabel", language), translation.lessonsLearned) +
      photoMarkup + linksMarkup + activityRelatedMarkup(activity, language);
    document.getElementById("activity-detail-content").setAttribute("aria-labelledby", "activity-detail-title");
    setupActivityImages();
    document.title = translation.title + " — " + ui("pageTitle", language);
  }

  function renderActivityRoute(language) {
    const section = document.getElementById("activities");
    const listView = document.getElementById("activities-list-view");
    const detailView = document.getElementById("activities-detail-view");
    const detailContent = document.getElementById("activity-detail-content");
    if (!section || !listView || !detailView || !detailContent) return;
    const match = window.location.hash.match(/^#activities\/([^/]+)$/);
    if (!match) {
      const wasReading = !detailView.hidden;
      listView.hidden = false;
      detailView.hidden = true;
      if (wasReading) {
        document.title = ui("pageTitle", language);
        const opener = activityState.opener;
        activityState.opener = null;
        if (window.location.hash === "" || window.location.hash === "#activities") {
          window.requestAnimationFrame(function () {
            if (opener && opener.isConnected && !opener.closest("[hidden]")) opener.focus({ preventScroll: true });
            else document.querySelector("#activities h2")?.focus({ preventScroll: true });
          });
        }
      }
      return;
    }

    let slug = "";
    try {
      slug = decodeURIComponent(match[1]);
    } catch (error) {
      slug = "";
    }
    const activity = activityState.activities.find(function (item) { return item.record.slug === slug; });
    listView.hidden = true;
    detailView.hidden = false;
    if (!activity) {
      detailContent.innerHTML = '<p class="font-body text-body-md">' + escapeHtml(ui("activitiesNotFound", language)) + "</p>";
      detailContent.removeAttribute("aria-labelledby");
      document.title = ui("pageTitle", language);
    } else {
      renderActivityDetail(activity, language);
    }
    window.requestAnimationFrame(function () {
      section.scrollIntoView({ block: "start", behavior: html.getAttribute("data-motion") === "reduced" ? "auto" : "smooth" });
      (detailContent.querySelector("h1") || detailContent).focus({ preventScroll: true });
    });
  }

  function renderActivityData(language) {
    const categories = document.getElementById("activities-categories");
    if (!categories) return;
    activityState.language = language;
    const seenIds = new Set();
    const seenSlugs = new Set();
    activityState.activities = (Array.isArray(content.activities) ? content.activities : [])
      .filter(function (activity) {
        if (!activity || activity.status !== "published") return false;
        const category = getActivityCategory(activity.category);
        const dates = activityDateRange(activity.date);
        if (typeof activity.id !== "string" || !activity.id.trim() ||
            typeof activity.slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(activity.slug) ||
            seenIds.has(activity.id) || seenSlugs.has(activity.slug) || !category || !dates) {
          console.error("Skipping a published activity with incomplete or invalid ID, slug, category, or date.", activity.id);
          return false;
        }
        seenIds.add(activity.id);
        seenSlugs.add(activity.slug);
        return true;
      })
      .map(function (record) {
        const translation = activityTranslation(record, language);
        if (!translation) {
          console.error("Skipping a published activity without a translated title and description.", record.id);
          return null;
        }
        return { record: record, translation: translation, dates: activityDateRange(record.date) };
      })
      .filter(Boolean)
      .sort(function (a, b) { return b.dates.start - a.dates.start; });

    if (activityState.category !== "all" &&
        !activityState.activities.some(function (item) { return item.record.category === activityState.category; })) {
      activityState.category = "all";
    }
    renderActivityCategories(language);
    renderActivityList(language);
    renderActivityRoute(language);
  }

  function setupActivities() {
    const categories = document.getElementById("activities-categories");
    if (categories) categories.addEventListener("click", function (event) {
      const button = event.target instanceof Element ? event.target.closest("button[data-activity-filter]") : null;
      if (!button) return;
      activityState.category = button.getAttribute("data-activity-filter") || "all";
      categories.querySelectorAll("button[data-activity-filter]").forEach(function (item) {
        const active = item === button;
        item.setAttribute("aria-pressed", active ? "true" : "false");
        item.classList.toggle("border-palestinian-red", active);
        item.classList.toggle("bg-palestinian-red", active);
        item.classList.toggle("text-light-on-primary", active);
        item.classList.toggle("border-light-outline", !active);
        item.classList.toggle("dark:border-dark-outline", !active);
      });
      renderActivityList(getLanguage());
    });
    document.addEventListener("click", function (event) {
      const link = event.target instanceof Element ? event.target.closest('a[href^="#activities/"]') : null;
      if (link) activityState.opener = link;
    });
    window.addEventListener("hashchange", function () { renderActivityRoute(getLanguage()); });
  }

  function renderLearningJourney(language) {
    const section = document.getElementById("journey");
    const emptyState = document.getElementById("journey-empty-state");
    if (!section || !emptyState) return;

    const groupDefinitions = [
      { category: "academic", element: "journey-academic-group", list: "journey-academic-list", heading: "journeyAcademicHeading" },
      { category: "milestone", element: "journey-milestones-group", list: "journey-milestones-list", heading: "journeyMilestonesHeading" },
      { category: "exploring", element: "journey-exploring-group", list: "journey-exploring-list", heading: "journeyExploringHeading" },
      { category: "future-direction", element: "journey-direction-group", list: "journey-direction-list", heading: "journeyDirectionHeading" }
    ];
    const allowedProgress = ["learning", "practicing", "applied", "exploring", "future"];
    const seenIds = new Set();
    const seenSlugs = new Set();
    groupDefinitions.forEach(function (group) {
      const list = document.getElementById(group.list);
      if (list) list.innerHTML = "";
    });
    const published = (Array.isArray(content.learningJourney) ? content.learningJourney : [])
      .filter(function (item) { return item && item.status === "published"; })
      .filter(function (item) {
        const hasDate = item.date !== null && item.date !== undefined && item.date !== "";
        const validDate = !hasDate || (
          typeof item.date === "string" &&
          /^\d{4}-\d{2}-\d{2}$/.test(item.date) &&
          !Number.isNaN(Date.parse(item.date + "T00:00:00Z")) &&
          new Date(item.date + "T00:00:00Z").toISOString().slice(0, 10) === item.date
        );
        if (typeof item.id !== "string" || !item.id.trim() ||
            typeof item.slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug) ||
            !groupDefinitions.some(function (group) { return group.category === item.category; }) ||
            !allowedProgress.includes(item.progress) || !validDate ||
            seenIds.has(item.id) || seenSlugs.has(item.slug)) {
          console.error("Skipping a published learning-journey entry with invalid or duplicate metadata.", item.id);
          return false;
        }
        seenIds.add(item.id);
        seenSlugs.add(item.slug);
        return true;
      })
      .map(function (record) {
        const order = [language].concat(supportedLanguages.filter(function (item) { return item !== language; }));
        const translation = order.map(function (item) {
          return record.translations && record.translations[item];
        }).find(function (item) {
          return item && typeof item.title === "string" && item.title.trim() &&
            typeof item.description === "string" && item.description.trim();
        });
        if (!translation) {
          console.error("Skipping a published learning-journey entry without a translated title and description.", record.id);
          return null;
        }
        return { record: record, translation: translation };
      })
      .filter(Boolean);

    const locales = { en: "en-US", fr: "fr-FR", ar: "ar" };
    const formatDate = function (date) {
      if (!date) return "";
      return new Intl.DateTimeFormat(locales[language] || locales.en, {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC"
      }).format(new Date(date + "T00:00:00Z"));
    };
    const renderRelatedLinks = function (record) {
      const links = [];
      (Array.isArray(record.relatedProjects) ? record.relatedProjects : []).forEach(function (slug) {
        const project = (content.projects || []).find(function (item) {
          return item.status === "published" && item.slug === slug;
        });
        const title = project && localized(project.titles, language);
        if (!project || !title) return;
        const label = ui("journeyProjectAction", language);
        links.push('<button type="button" class="learning-related-link rounded-full border border-light-outline dark:border-dark-outline px-3 py-1.5 font-label text-label-sm hover:border-palestinian-red" data-learning-project="' +
          escapeHtml(project.id) + '" aria-haspopup="dialog" aria-label="' + escapeHtml(label + ": " + title) + '">' +
          escapeHtml(label + " · " + title) + "</button>");
      });
      (Array.isArray(record.relatedArticles) ? record.relatedArticles : []).forEach(function (slug) {
        const article = (content.articles || []).find(function (item) {
          return item.status === "published" && typeof item.slug === "string" && item.slug === slug &&
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug);
        });
        const translations = article && article.translations;
        const order = [language].concat(supportedLanguages.filter(function (item) { return item !== language; }));
        const translated = order.map(function (item) { return translations && translations[item]; })
          .find(function (item) { return item && typeof item.title === "string" && item.title.trim(); });
        if (!translated) return;
        const label = ui("journeyArticleAction", language);
        links.push('<a class="learning-related-link inline-flex rounded-full border border-light-outline dark:border-dark-outline px-3 py-1.5 font-label text-label-sm hover:border-palestinian-red" href="#journal/' +
          encodeURIComponent(article.slug) + '" aria-label="' + escapeHtml(label + ": " + translated.title.trim()) + '">' +
          escapeHtml(label + " · " + translated.title.trim()) + "</a>");
      });
      return links.length
        ? '<div class="mt-gutter-md flex flex-wrap gap-2">' + links.join("") + "</div>"
        : "";
    };

    published.sort(function (a, b) {
      const aDate = a.record.date || "";
      const bDate = b.record.date || "";
      if (aDate && bDate) return aDate.localeCompare(bDate);
      if (aDate) return -1;
      if (bDate) return 1;
      return 0;
    });

    published.forEach(function (item) {
      const record = item.record;
      const dateLabel = formatDate(record.date) || localized(record.period, language);
      const progressKey = {
        learning: "journeyStatusLearning",
        practicing: "journeyStatusPracticing",
        applied: "journeyStatusApplied",
        exploring: "journeyStatusExploring",
        future: "journeyStatusFuture"
      }[record.progress];
      const status = ui(progressKey, language);
      const dateMarkup = dateLabel
        ? (record.date
          ? '<time class="font-label text-label-sm text-light-surface-muted dark:text-dark-surface-muted" datetime="' +
            escapeHtml(record.date) + '">' + escapeHtml(dateLabel) + "</time>"
          : '<p class="font-label text-label-sm text-light-surface-muted dark:text-dark-surface-muted">' + escapeHtml(dateLabel) + "</p>")
        : "";
      const markup = '<li class="learning-timeline-item"><article class="learning-entry rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container-highest p-gutter-md" data-progress="' +
        escapeHtml(record.progress) + '">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
        (status ? '<span class="learning-status rounded-full px-3 py-1 font-label text-label-sm">' + escapeHtml(status) + "</span>" : "") +
        dateMarkup + "</div>" +
        '<h4 class="font-headline text-title-md mt-gutter-sm">' + escapeHtml(item.translation.title.trim()) + "</h4>" +
        '<p class="font-body text-body-sm text-light-surface-muted dark:text-dark-surface-muted mt-1 whitespace-pre-line">' +
        escapeHtml(item.translation.description.trim()) + "</p>" + renderRelatedLinks(record) + "</article></li>";
      const group = groupDefinitions.find(function (candidate) { return candidate.category === record.category; });
      const list = group && document.getElementById(group.list);
      if (list) list.insertAdjacentHTML("beforeend", markup);
    });

    let visibleCount = 0;
    groupDefinitions.forEach(function (group) {
      const element = document.getElementById(group.element);
      const list = document.getElementById(group.list);
      if (!element || !list) return;
      const heading = ui(group.heading, language);
      const hasItems = list.children.length > 0;
      element.hidden = !hasItems || !heading;
      list.setAttribute("aria-label", heading);
      visibleCount += list.children.length;
    });
    emptyState.hidden = visibleCount > 0;
  }

  function setupLearningJourney() {
    const section = document.getElementById("journey");
    if (!section) return;
    section.addEventListener("click", function (event) {
      const button = event.target instanceof Element
        ? event.target.closest("button[data-learning-project]")
        : null;
      if (button) openProjectDetails(button.getAttribute("data-learning-project"), getLanguage());
    });
  }

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(!html.classList.contains("dark"));
    });
  }

  document.querySelectorAll(".lang-btn").forEach(function (button) {
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", function () {
      applyLanguage(button.getAttribute("data-lang"));
    });
  });

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  function applyMotionPreference(event) {
    html.setAttribute("data-motion", event.matches ? "reduced" : "full");
  }
  applyMotionPreference(motionQuery);
  if (typeof motionQuery.addEventListener === "function") motionQuery.addEventListener("change", applyMotionPreference);

  setupMobileNavigation();
  setupFilters();
  setupJournal();
  setupActivities();
  setupCertifications();
  setupLearningJourney();
  setupScrollEnhancements();
  applyTheme(html.classList.contains("dark"));
  applyLanguage(getLanguage());
})();
