window.PORTFOLIO_CONTENT = {
  skills: [
    {
      key: "skillsAiTitle",
      icon: "neurology",
      items: [
        { en: "Machine Learning", fr: "Apprentissage automatique", ar: "تعلم الآلة" },
        "Scikit-learn", "LangChain", "LangGraph", "RAG",
        { en: "AI Agents", fr: "Agents IA", ar: "وكلاء الذكاء الاصطناعي" }
      ]
    },
    {
      key: "skillsDataTitle",
      icon: "analytics",
      items: [
        "Python", "Pandas",
        { en: "Exploratory Data Analysis", fr: "Analyse exploratoire des données", ar: "التحليل الاستكشافي للبيانات" },
        { en: "Model Evaluation", fr: "Évaluation des modèles", ar: "تقييم النماذج" }
      ]
    },
    {
      key: "skillsWebTitle",
      icon: "code",
      items: ["JavaScript", "HTML", "CSS", "React", "Django REST Framework"]
    },
    {
      key: "skillsToolsTitle",
      icon: "build",
      items: [
        "Git", "GitHub", "VS Code", "Google Colab",
        { en: "n8n (basic)", fr: "n8n (notions de base)", ar: "n8n (أساسيات)" }
      ]
    }
  ],
  // Projects keep their repository URL; add demoUrl only for a real, available
  // HTTP(S) demonstration. The Live Demo action is omitted when it is absent or invalid.
  projects: [
    {
      id: "videomind-ai",
      slug: "videomind-ai",
      category: "ai",
      status: "published",
      featured: true,
      teamProject: false,
      contribution: {
        en: "Built an application for summarizing YouTube videos and answering questions from timestamped source segments.",
        fr: "Développement d’une application de résumé de vidéos YouTube et de réponses fondées sur des segments horodatés.",
        ar: "بناء تطبيق لتلخيص فيديوهات YouTube والإجابة على الأسئلة اعتماداً على مقاطع مصدرية موقّتة."
      },
      titles: {
        en: "VideoMind AI",
        fr: "VideoMind AI",
        ar: "VideoMind AI"
      },
      summaries: {
        en: "Structured summaries and grounded answers from YouTube videos, linked to timestamped source passages.",
        fr: "Résumés structurés et réponses sourcées à partir de vidéos YouTube, reliés aux passages horodatés.",
        ar: "ملخصات منظمة وإجابات مستندة إلى مقاطع موقّتة من فيديوهات YouTube."
      },
      problem: {
        en: "Reviewing long videos and locating relevant source passages is time-consuming.",
        fr: "Examiner des vidéos longues et retrouver les passages pertinents prend beaucoup de temps.",
        ar: "مراجعة الفيديوهات الطويلة وتحديد المقاطع ذات الصلة تستغرق وقتاً كبيراً."
      },
      solution: {
        en: "The application generates structured summaries and answers with timestamped source context.",
        fr: "L’application génère des résumés structurés et des réponses contextualisées par des horodatages.",
        ar: "يولد التطبيق ملخصات منظمة وإجابات مرتبطة بالسياق الموقّت."
      },
      technicalApproach: {
        en: "Uses retrieval-augmented generation to connect generated answers with relevant source segments.",
        fr: "Utilise la génération augmentée par récupération pour relier les réponses aux segments pertinents.",
        ar: "يستخدم التوليد المعزز بالاسترجاع لربط الإجابات بالمقاطع المصدرية ذات الصلة."
      },
      architecture: {
        en: "Python application with a RAG pipeline, Groq API integration, and Pydantic for structured data.",
        fr: "Application Python avec pipeline RAG, intégration à l’API Groq et Pydantic pour les données structurées.",
        ar: "تطبيق Python يتضمن خط أنابيب RAG وتكامل API Groq وPydantic للبيانات المنظمة."
      },
      challenges: {},
      results: {},
      lessons: {},
      technologies: ["Python", "Groq API", "Pydantic", "RAG"],
      repository: "https://github.com/HalimaaSeddik/VideoMind-Ai",
      demoUrl: "https://videominddai.netlify.app/",
      metrics: []
    },
    {
      id: "anti-ransomware-response-agent",
      slug: "anti-ransomware-response-agent",
      category: "ai",
      status: "published",
      featured: true,
      teamProject: true,
      contribution: {
        en: "Developed the AI Response Agent in a team project. The agent evaluates investigation context and proposes human-approved response actions.",
        fr: "Développement de l’agent IA de réponse dans un projet d’équipe. Il évalue le contexte d’investigation et propose des actions validées par un humain.",
        ar: "طورتُ وكيل الاستجابة بالذكاء الاصطناعي ضمن مشروع جماعي؛ يقيّم الوكيل سياق التحقيق ويقترح إجراءات تتطلب موافقة بشرية."
      },
      titles: {
        en: "AI Anti-Ransomware — Response Agent",
        fr: "IA Anti-Ransomware — Agent de réponse",
        ar: "ذكاء اصطناعي مضاد للفدية — وكيل الاستجابة"
      },
      summaries: {
        en: "A team-built agent that proposes context-aware security responses for human approval.",
        fr: "Un agent développé en équipe qui propose des réponses de sécurité contextualisées, soumises à validation humaine.",
        ar: "وكيل طوّره فريق لاقتراح استجابات أمنية تراعي السياق وتخضع لموافقة بشرية."
      },
      problem: {
        en: "Investigations require context-aware response proposals while keeping sensitive actions under human control.",
        fr: "Les investigations exigent des propositions adaptées au contexte tout en maintenant les actions sensibles sous contrôle humain.",
        ar: "تتطلب التحقيقات اقتراح استجابات تراعي السياق مع إبقاء الإجراءات الحساسة تحت السيطرة البشرية."
      },
      solution: {
        en: "The Response Agent proposes suitable actions and requires human approval for sensitive or destructive responses.",
        fr: "L’agent de réponse propose des actions appropriées et exige une validation humaine pour les réponses sensibles.",
        ar: "يقترح وكيل الاستجابة إجراءات مناسبة ويشترط موافقة بشرية على الاستجابات الحساسة أو المدمرة."
      },
      technicalApproach: {
        en: "Built with Python and LangGraph in a team multi-agent system.",
        fr: "Construit avec Python et LangGraph dans un système multi-agents d’équipe.",
        ar: "مبني باستخدام Python وLangGraph ضمن نظام متعدد الوكلاء لفريق عمل."
      },
      architecture: {
        en: "The Response Agent is one component of the university team system and does not directly execute destructive actions.",
        fr: "L’agent de réponse est un composant du système universitaire et n’exécute pas directement d’actions destructrices.",
        ar: "وكيل الاستجابة جزء من نظام المشروع الجامعي ولا ينفذ الإجراءات المدمرة مباشرة."
      },
      challenges: {},
      results: {},
      lessons: {},
      technologies: ["Python", "LangGraph", "Pytest"],
      repository: "https://github.com/Conduite-Projets-2026/Anti-ransomware",
      demo: null,
      metrics: []
    },
    {
      id: "customer-churn-prediction",
      slug: "customer-churn-prediction",
      category: "data",
      status: "published",
      featured: true,
      teamProject: false,
      contribution: {
        en: "Built a classification project with preprocessing, feature scaling and one-hot encoding.",
        fr: "Réalisation d’un projet de classification avec prétraitement, mise à l’échelle et encodage one-hot.",
        ar: "بناء مشروع تصنيف يتضمن المعالجة المسبقة وتوحيد الميزات والترميز one-hot."
      },
      titles: {
        en: "Customer Churn Prediction",
        fr: "Prédiction du désabonnement client",
        ar: "التنبؤ بتوقف العملاء"
      },
      summaries: {
        en: "A Scikit-learn classification pipeline for predicting customer churn, with verified evaluation metrics.",
        fr: "Pipeline de classification Scikit-learn pour prédire le désabonnement client, avec des métriques d’évaluation vérifiées.",
        ar: "خط تصنيف باستخدام Scikit-learn للتنبؤ بتوقف العملاء، مع مقاييس تقييم موثقة."
      },
      problem: {
        en: "A model is needed to predict whether a customer belongs to the churn class.",
        fr: "Il faut prédire si un client appartient à la classe désabonnée.",
        ar: "يلزم نموذج للتنبؤ بما إذا كان العميل ينتمي إلى فئة التوقف."
      },
      solution: {
        en: "A Logistic Regression pipeline preprocesses inputs with scaling and one-hot encoding before classification.",
        fr: "Une pipeline de régression logistique prétraite les données avec mise à l’échelle et encodage one-hot.",
        ar: "يستخدم خط معالجة يتكون من Logistic Regression ويطبق Scaling وOne-Hot Encoding قبل التصنيف."
      },
      technicalApproach: {
        en: "Used StandardScaler and OneHotEncoder inside a Scikit-learn Pipeline.",
        fr: "Utilisation de StandardScaler et OneHotEncoder dans un Pipeline Scikit-learn.",
        ar: "استخدام StandardScaler وOneHotEncoder داخل Pipeline من Scikit-learn."
      },
      architecture: {
        en: "Python preprocessing and classification pipeline built with Pandas and Scikit-learn.",
        fr: "Pipeline Python de prétraitement et de classification construit avec Pandas et Scikit-learn.",
        ar: "خط معالجة وتصنيف Python مبني باستخدام Pandas وScikit-learn."
      },
      challenges: {},
      results: {
        en: "Verified evaluation: accuracy 80.55%; F1-score for the churn ('Yes') class 0.60.",
        fr: "Évaluation vérifiée : exactitude 80,55 % ; F1-score de la classe « Yes » 0,60.",
        ar: "نتيجة تقييم موثقة: الدقة 80.55%؛ ودرجة F1 لفئة التوقف «Yes» هي 0.60."
      },
      lessons: {},
      technologies: ["Python", "Pandas", "Scikit-learn", "Logistic Regression", "StandardScaler", "OneHotEncoder", "Pipeline"],
      repository: "https://github.com/HalimaaSeddik/CustomerChurnPredectionModel",
      demo: null,
      metrics: [
        { key: "accuracy", value: "80.55%", scope: "whole_test_set" },
        { key: "churn_f1", value: "0.60", scope: "yes_class" }
      ]
    }
  ],
  // Article records use id, slug, category, status, publicationDate, coverImage,
  // featured, readingTime, tags, links, relatedProjects, relatedArticles, and
  // translations:{en,fr,ar:{title,excerpt,coverAlt,markdown|markdownFile}}.
  // markdownFile paths must stay under content/articles/<slug>/.
  // Only fully translated, dated records with status "published" are rendered.
  articles: [],
  // Certificate records use unique id/slug, status (draft/published), verified
  // (true required for display), category, issueDate (YYYY, YYYY-MM, YYYY-MM-DD,
  // or null), optional credentialUrl, credentialId and preview:{type:"image"|"pdf",
  // src}. Image/PDF previews must be under assets/images/certificates/ or
  // assets/documents/certificates/, respectively. Translations are
  // {en,fr,ar:{title,issuer,description,skills:[...]}}. Only complete,
  // verified records with status "published" are rendered.
  certifications: [

{
  id: "example-ml-certificate",
  slug: "example-ml-certificate",
  status: "draft",
  verified: false,
  category: "artificial-intelligence-machine-learning",
  issueDate: "2025-06-15",
  credentialUrl: "https://credentials.example.org/verify/example-id",
  credentialId: "EXAMPLE-123",
  preview: {
    type: "pdf",
    src: "./assets/certificates/example-ml-certificate.pdf"
  },
  translations: {
    en: {
      title: "Example Machine Learning Certificate",
      issuer: "Example Institute",
      description: "Example description of the verified training.",
      skills: ["Machine Learning", "Model Evaluation"]
    },
    fr: {
      title: "Certificat exemple en apprentissage automatique",
      issuer: "Example Institute",
      description: "Exemple de description de la formation vérifiée.",
      skills: ["Apprentissage automatique", "Évaluation des modèles"]
    },
    ar: {
      title: "شهادة تجريبية في تعلم الآلة",
      issuer: "Example Institute",
      description: "وصف تجريبي للتكوين الموثق.",
      skills: ["تعلم الآلة", "تقييم النماذج"]
    }
  }
},
//certeficate 1
{
  id: "datacamp-ai-engineering-langchain",
  slug: "datacamp-ai-engineering-langchain",
  status: "published",
  verified: true,
  category: "artificial-intelligence-machine-learning",
  issueDate: "2026-10-29",

  credentialUrl: "https://www.datacamp.com/statement-of-accomplishment/track/dc9857daec15fa27f408a13578a30eaa4bd9dc73?raw=1",

  credentialId: "977,053",
 preview: {
    type: "pdf",
    src: "./assets/certificates/datacamp-ai-engineering-langchain.pdf"
  },
  translations: {
    en: {
      title: "AI Engineering with LangChain",
      issuer: "DataCamp",
      description: "Successfully completed the AI Engineering with LangChain learning track, with a total duration of 15 hours.",
      skills: [
        "AI Engineering",
        "LangChain",
        "LLM Application Development"
      ]
    },

    fr: {
      title: "Ingénierie de l'IA avec LangChain",
      issuer: "DataCamp",
      description: "Parcours de formation AI Engineering with LangChain terminé avec succès, pour une durée totale de 15 heures.",
      skills: [
        "Ingénierie de l'IA",
        "LangChain",
        "Développement d'applications LLM"
      ]
    },

    ar: {
      title: "هندسة الذكاء الاصطناعي باستخدام LangChain",
      issuer: "DataCamp",
      description: "إتمام مسار تعليمي في هندسة الذكاء الاصطناعي باستخدام LangChain بنجاح، بمدة إجمالية قدرها 15 ساعة.",
      skills: [
        "هندسة الذكاء الاصطناعي",
        "LangChain",
        "تطوير تطبيقات النماذج اللغوية الكبيرة"
      ]
    }
  }
}







  ],
  // Activity records use unique id/slug, category, status, date (YYYY, YYYY-MM,
  // YYYY-MM-DD or {start,end}), optional translated organization/location,
  // highlight, photos:[{src,alt,
  // caption}], verified links, related project/article slugs, and translations
  // {en,fr,ar:{title,description,role,contribution,lessonsLearned}}. Published
  // records need a valid date, category, translated title, and description.
  activities: [
    {
      id: "datalab-2026-second-place",
      slug: "datalab-2026-second-place",
      category: "competition-achievement",
      status: "published",
      date: "2026",
      highlight: {
        en: "Second Place",
        fr: "Deuxième place",
        ar: "المركز الثاني"
      },
      photos: [
      {
        src: "assets/images/activities/datalab-2026-team.jpg",
        alt: "DataLab 2026 team during the competition",
        caption: "A memorable moment from DataLab 2026."
      }
    ],
      translations: {
        en: {
          title: "DataLab 2026 — Second Place",
          description: "Achieved second place as part of a three-member team in DataLab 2026, a competition featuring five Data Science and Machine Learning challenges. The experience involved collaborative problem-solving, experimentation with machine learning models, and evaluating different approaches across multiple challenges."
        },
        fr: {
          title: "DataLab 2026 — Deuxième place",
          description: "Nous avons obtenu la deuxième place au sein d’une équipe de trois personnes lors de DataLab 2026, une compétition composée de cinq défis en science des données et en apprentissage automatique. Cette expérience a mobilisé la résolution collaborative de problèmes, l’expérimentation de modèles d’apprentissage automatique et l’évaluation de différentes approches sur plusieurs défis."
        },
        ar: {
          title: "DataLab 2026 — المركز الثاني",
          description: "حققتُ المركز الثاني ضمن فريق مكوّن من ثلاثة أعضاء في DataLab 2026، وهي مسابقة تضمنت خمسة تحديات في علوم البيانات وتعلم الآلة. شملت التجربة حل المشكلات بالتعاون، وتجربة نماذج تعلم الآلة، وتقييم أساليب مختلفة عبر تحديات متعددة."
        }
      }
    }
  ],
  // Learning items use unique id/slug, category (academic, milestone,
  // exploring, future-direction), publication status (draft/published),
  // progress (learning, practicing, applied, exploring, future), optional
  // verified date/period, related project/article slugs, and translations.
  learningJourney: [
    {
      id: "estin-ai-data-science",
      slug: "estin-ai-data-science",
      category: "academic",
      status: "published",
      progress: "learning",
      date: null,
      period: null,
      relatedProjects: [],
      relatedArticles: [],
      translations: {
        en: {
          title: "ESTIN · 2CS",
          description: "Studying Artificial Intelligence and Data Science at ESTIN as a 2CS student."
        },
        fr: {
          title: "ESTIN · 2CS",
          description: "Études en intelligence artificielle et science des données à ESTIN, en 2CS."
        },
        ar: {
          title: "ESTIN · 2CS",
          description: "أدرس الذكاء الاصطناعي وعلوم البيانات في ESTIN ضمن مسار 2CS."
        }
      }
    },
    {
      id: "machine-learning-classification",
      slug: "machine-learning-classification",
      category: "milestone",
      status: "published",
      progress: "applied",
      date: null,
      period: null,
      relatedProjects: ["customer-churn-prediction"],
      relatedArticles: [],
      translations: {
        en: {
          title: "Applying machine learning to a classification task",
          description: "Practiced preprocessing and model evaluation in the customer churn prediction project."
        },
        fr: {
          title: "Appliquer l’apprentissage automatique à une tâche de classification",
          description: "Mise en pratique du prétraitement et de l’évaluation d’un modèle dans le projet de prédiction du désabonnement client."
        },
        ar: {
          title: "تطبيق تعلم الآلة على مهمة تصنيف",
          description: "تدرّبت على المعالجة المسبقة وتقييم النموذج ضمن مشروع التنبؤ بتوقف العملاء."
        }
      }
    },
    {
      id: "retrieval-grounded-video-answers",
      slug: "retrieval-grounded-video-answers",
      category: "milestone",
      status: "published",
      progress: "applied",
      date: null,
      period: null,
      relatedProjects: ["videomind-ai"],
      relatedArticles: [],
      translations: {
        en: {
          title: "Connecting AI answers to their source context",
          description: "Practiced retrieval-augmented generation by linking answers to timestamped video passages."
        },
        fr: {
          title: "Relier les réponses IA à leurs sources",
          description: "Mise en pratique de la génération augmentée par récupération en reliant les réponses à des passages vidéo horodatés."
        },
        ar: {
          title: "ربط إجابات الذكاء الاصطناعي بمصادرها",
          description: "طبّقت التوليد المعزز بالاسترجاع عبر ربط الإجابات بمقاطع فيديو محددة زمنيًا."
        }
      }
    },
    {
      id: "human-reviewed-agent-workflow",
      slug: "human-reviewed-agent-workflow",
      category: "milestone",
      status: "published",
      progress: "applied",
      date: null,
      period: null,
      relatedProjects: ["anti-ransomware-response-agent"],
      relatedArticles: [],
      translations: {
        en: {
          title: "Building AI agent workflows with human review",
          description: "Contributed the response-agent component to a team project where sensitive actions require human approval."
        },
        fr: {
          title: "Créer des flux d’agents IA avec validation humaine",
          description: "Contribution au composant agent de réponse d’un projet d’équipe où les actions sensibles nécessitent une validation humaine."
        },
        ar: {
          title: "بناء تدفقات لوكلاء الذكاء الاصطناعي بمراجعة بشرية",
          description: "ساهمت في مكوّن وكيل الاستجابة ضمن مشروع جماعي يتطلب موافقة بشرية على الإجراءات الحساسة."
        }
      }
    },
    {
      id: "practical-ai-data-science",
      slug: "practical-ai-data-science",
      category: "exploring",
      status: "published",
      progress: "exploring",
      date: null,
      period: null,
      relatedProjects: [],
      relatedArticles: [],
      translations: {
        en: {
          title: "Practical AI and Data Science",
          description: "Continuing to explore how AI and data-science methods can turn information into useful applications through study and hands-on work."
        },
        fr: {
          title: "IA et science des données appliquées",
          description: "Je continue d’explorer comment l’IA et la science des données peuvent transformer l’information en applications utiles, par l’étude et la pratique."
        },
        ar: {
          title: "الذكاء الاصطناعي وعلوم البيانات بالتطبيق العملي",
          description: "أواصل استكشاف كيفية توظيف الذكاء الاصطناعي وعلوم البيانات لتحويل المعلومات إلى تطبيقات مفيدة عبر الدراسة والتطبيق."
        }
      }
    },
    {
      id: "future-intelligent-applications",
      slug: "future-intelligent-applications",
      category: "future-direction",
      status: "published",
      progress: "future",
      date: null,
      period: null,
      relatedProjects: [],
      relatedArticles: [],
      translations: {
        en: {
          title: "Intelligent applications, engineered with care",
          description: "I want to deepen my work across AI, Data Science, and practical software engineering, focusing on useful and responsibly designed applications."
        },
        fr: {
          title: "Des applications intelligentes conçues avec soin",
          description: "Je souhaite approfondir mon travail en IA, science des données et génie logiciel pratique, en privilégiant des applications utiles et conçues de manière responsable."
        },
        ar: {
          title: "تطبيقات ذكية بهندسة متأنية",
          description: "أطمح إلى التعمق في الذكاء الاصطناعي وعلوم البيانات وهندسة البرمجيات العملية، مع التركيز على تطبيقات مفيدة ومصممة بمسؤولية."
        }
      }
    }
  ]
};
