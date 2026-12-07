import type { Localized } from "@/lib/i18n";

export interface ProjectLink {
  label: Localized;
  url: string;
  /** The deployed site: its host is shown in the browser frame. */
  live?: boolean;
}

/** Names of the icons shown beside key features (mapped in components/projects/featureIcons.ts). */
export type FeatureIcon =
  | "compass" | "route" | "sparkles" | "ticket" | "mail" | "key" | "calendar" | "swap" | "approve"
  | "attendance" | "shield" | "languages" | "grid" | "search" | "link" | "policy" | "people"
  | "building" | "folder" | "network" | "plug" | "builder" | "gauge" | "compare" | "matrix"
  | "extract" | "gap" | "evidence";

/** Abstract cover artwork shown while a project has no approved screenshots. */
export type Motif = "route" | "grid" | "hub" | "layers" | "matrix";

export interface Project {
  /** Also the folder of its images: public/images/projects/<slug>/ */
  slug: string;
  /** lead = large opening feature, highlight = wide showcase, compact = card in a grid */
  layout: "lead" | "highlight" | "compact";
  motif: Motif;
  name: Localized;
  headline?: Localized;
  category: Localized;
  period?: Localized;
  overview: Localized;
  features: Localized<string[]>;
  /** Same order as features. */
  featureIcons: FeatureIcon[];
  contribution: Localized<string[]>;
  /** Context about team work and scope, so nothing reads as a solo build. */
  note: Localized;
  technologies: string[];
  links: ProjectLink[];
  /** Part of the cooperative training group on the home page. */
  training?: boolean;
}

const hospitalStack = ["HTML", "CSS", "JavaScript", "Node.js", "MySQL", "REST APIs", "GitHub"];

const trainingSamples: ProjectLink = {
  label: { en: "Internship work samples", ar: "نماذج من أعمال التدريب" },
  url: "https://github.com/RemaAlghamdi707/Hospital_Internship_Work_Samples",
};

const healthcareTraining = {
  en: "Healthcare Software — Cooperative Training",
  ar: "برمجيات صحية — تدريب تعاوني",
};

const trainingNote = {
  en: "A contribution made within the development team during cooperative training at King Abdulaziz Hospital.",
  ar: "مساهمة ضمن فريق العمل خلال التدريب التعاوني في مستشفى الملك عبد العزيز.",
};

/** Order here is the order on the site; numbers are derived from it. */
export const projects: Project[] = [
  {
    slug: "rahhal",
    layout: "lead",
    motif: "route",
    name: { en: "Rahhal", ar: "رحال" },
    headline: { en: "AI-Powered Tourism Web Platform", ar: "منصة سياحية مدعومة بالذكاء الاصطناعي" },
    category: {
      en: "Graduation Project — Full-Stack Development",
      ar: "مشروع التخرج — تطوير متكامل",
    },
    period: { en: "January 2025 – May 2026", ar: "يناير 2025 – مايو 2026" },
    overview: {
      en: "Rahhal is a full-stack tourism web platform that brings destination discovery, trip planning, personalized travel recommendations, and booking together in one digital platform.",
      ar: "رحال منصة ويب سياحية متكاملة تجمع استكشاف الوجهات وتخطيط الرحلات والتوصيات المخصّصة والحجز في منصة رقمية واحدة.",
    },
    features: {
      en: [
        "Destination discovery",
        "AI-powered trip planning",
        "Personalized travel recommendations",
        "Booking functionality",
        "Email communication",
        "Password recovery",
      ],
      ar: [
        "استكشاف الوجهات",
        "تخطيط الرحلات بالذكاء الاصطناعي",
        "توصيات سفر مخصّصة",
        "إمكانية الحجز",
        "التواصل عبر البريد الإلكتروني",
        "استعادة كلمة المرور",
      ],
    },
    featureIcons: ["compass", "route", "sparkles", "ticket", "mail", "key"],
    contribution: {
      en: [
        "Collaborated with the project team throughout the software development lifecycle, contributing to requirements analysis, system design, development, integration, and testing.",
      ],
      ar: [
        "تعاونت مع فريق المشروع طوال دورة حياة تطوير البرمجيات، وساهمت في تحليل المتطلبات وتصميم النظام والتطوير والتكامل والاختبار.",
      ],
    },
    note: {
      en: "A team project: all team members took part in every stage of its development.",
      ar: "مشروع جماعي شارك جميع أعضاء الفريق في مراحل تطويره.",
    },
    technologies: ["React.js", "NestJS", "MySQL", "OpenAI API", "SendGrid"],
    links: [{ label: { en: "Live website", ar: "الموقع المباشر" }, url: "https://www.rahhal.it.com/home", live: true }],
  },
  {
    slug: "shift-management",
    layout: "compact",
    motif: "grid",
    name: { en: "Shift Management System", ar: "نظام إدارة المناوبات" },
    category: healthcareTraining,
    overview: {
      en: "An internal web-based system designed to digitize and streamline hospital staff scheduling, shift requests, approvals, and attendance management.",
      ar: "نظام ويب داخلي يهدف إلى رقمنة وتسهيل جدولة منسوبي المستشفى وطلبات المناوبات والموافقات وإدارة الحضور.",
    },
    features: {
      en: [
        "Employee shift scheduling",
        "Shift swap and edit requests",
        "Request approvals",
        "Attendance management",
        "Role-based access",
        "Arabic and English support",
      ],
      ar: [
        "جدولة مناوبات الموظفين",
        "طلبات تبديل المناوبات وتعديلها",
        "اعتماد الطلبات",
        "إدارة الحضور",
        "صلاحيات مبنية على الأدوار",
        "دعم العربية والإنجليزية",
      ],
    },
    featureIcons: ["calendar", "swap", "approve", "attendance", "shield", "languages"],
    contribution: {
      en: [
        "Designed and developed interfaces for employees, department managers, and administrators.",
        "Designed core database tables and relationships.",
        "Collaborated on REST API development.",
        "Conducted integration testing.",
        "Assisted with internal deployment.",
        "Prepared user manuals and project planning documentation.",
      ],
      ar: [
        "تصميم وتطوير واجهات الموظفين ومديري الأقسام ومسؤولي النظام.",
        "تصميم جداول قاعدة البيانات الأساسية وعلاقاتها.",
        "التعاون في تطوير REST APIs.",
        "تنفيذ اختبارات التكامل.",
        "المساعدة في النشر الداخلي.",
        "إعداد أدلة المستخدم ووثائق تخطيط المشروع.",
      ],
    },
    note: trainingNote,
    training: true,
    technologies: hospitalStack,
    links: [trainingSamples],
  },
  {
    slug: "unified-links-portal",
    layout: "compact",
    motif: "hub",
    name: { en: "Unified Links Portal", ar: "البوابة الموحدة للروابط" },
    category: healthcareTraining,
    overview: {
      en: "A centralized platform that provides hospital employees with organized access to internal systems, digital services, and official documents.",
      ar: "منصة مركزية تتيح لموظفي المستشفى وصولًا منظّمًا إلى الأنظمة الداخلية والخدمات الرقمية والوثائق الرسمية.",
    },
    features: {
      en: [
        "Centralized access to hospital systems",
        "Search and categorized links",
        "Dynamic link management",
        "Role-based access control",
        "Bilingual interface",
      ],
      ar: [
        "وصول موحّد إلى أنظمة المستشفى",
        "البحث وتصنيف الروابط",
        "إدارة ديناميكية للروابط",
        "التحكم في الوصول وفق الأدوار",
        "واجهة ثنائية اللغة",
      ],
    },
    featureIcons: ["grid", "search", "link", "shield", "languages"],
    contribution: {
      en: [
        "Designed and customized portal interfaces.",
        "Improved navigation and content organization.",
        "Worked on database tables and relationships.",
        "Contributed to backend filtering and access permissions.",
        "Participated in integration testing and deployment.",
        "Prepared user and project documentation.",
      ],
      ar: [
        "تصميم واجهات البوابة وتخصيصها.",
        "تحسين التنقل وتنظيم المحتوى.",
        "العمل على جداول قاعدة البيانات وعلاقاتها.",
        "المساهمة في التصفية وصلاحيات الوصول في الواجهة الخلفية.",
        "المشاركة في اختبارات التكامل والنشر.",
        "إعداد وثائق المستخدم والمشروع.",
      ],
    },
    note: trainingNote,
    training: true,
    technologies: hospitalStack,
    links: [trainingSamples],
  },
  {
    slug: "quality-management",
    layout: "compact",
    motif: "layers",
    name: { en: "Quality Management System (QMS)", ar: "نظام إدارة الجودة (QMS)" },
    category: healthcareTraining,
    overview: {
      en: "A web-based platform designed to centralize hospital quality operations, policies, meetings, documentation, and accreditation-related activities.",
      ar: "منصة ويب تهدف إلى توحيد عمليات الجودة في المستشفى وسياساتها واجتماعاتها ووثائقها والأنشطة المرتبطة بالاعتماد.",
    },
    features: {
      en: [
        "Policy management",
        "Committee and meeting management",
        "Facility management",
        "Quality documentation",
        "Multi-facility support",
        "Accreditation system integration",
      ],
      ar: [
        "إدارة السياسات",
        "إدارة اللجان والاجتماعات",
        "إدارة المنشآت",
        "توثيق أعمال الجودة",
        "دعم تعدد المنشآت",
        "التكامل مع نظام الاعتماد",
      ],
    },
    featureIcons: ["policy", "people", "building", "folder", "network", "plug"],
    contribution: {
      en: [
        "Extended and enhanced existing system modules.",
        "Designed and improved management interfaces.",
        "Created and updated database tables.",
        "Contributed to multi-facility data management.",
        "Developed and updated REST APIs.",
        "Participated in functional testing and deployment.",
        "Prepared user manuals and project documentation.",
      ],
      ar: [
        "توسعة وتحسين وحدات النظام القائمة.",
        "تصميم وتحسين واجهات الإدارة.",
        "إنشاء وتحديث جداول قاعدة البيانات.",
        "المساهمة في إدارة بيانات المنشآت المتعددة.",
        "تطوير وتحديث REST APIs.",
        "المشاركة في الاختبارات الوظيفية والنشر.",
        "إعداد أدلة المستخدم ووثائق المشروع.",
      ],
    },
    note: {
      en: "My work extended and improved an existing system within the cooperative training team; it was not built from scratch.",
      ar: "تركّزت مساهمتي، ضمن فريق التدريب التعاوني، على تطوير نظام قائم وتحسينه وتوسعته، لا على بنائه من الصفر.",
    },
    training: true,
    technologies: hospitalStack,
    links: [trainingSamples],
  },
  {
    slug: "standards-management",
    layout: "highlight",
    motif: "matrix",
    name: { en: "Standards Management System (QSMS)", ar: "نظام إدارة المعايير والاعتمادات (QSMS)" },
    category: { en: "Healthcare Software — AI Integration", ar: "برمجيات صحية — تكامل الذكاء الاصطناعي" },
    overview: {
      en: "A web-based system designed to manage healthcare accreditation programs, standards, evidence, and compliance progress, including CBAHI and ISO frameworks.",
      ar: "نظام ويب لإدارة برامج الاعتماد الصحي ومعاييرها وشواهدها ومتابعة التقدم في الامتثال، ويشمل أطر CBAHI وISO.",
    },
    features: {
      en: [
        "Accreditation builder",
        "Accreditation progress dashboards",
        "Standards comparison",
        "Cross-standards mapping matrix",
        "AI-powered document extraction from PDF and CSV files",
        "AI-based gap analysis",
        "Evidence management and reuse",
      ],
      ar: [
        "أداة بناء برامج الاعتماد",
        "لوحات متابعة تقدم الاعتماد",
        "مقارنة المعايير",
        "مصفوفة الربط بين المعايير",
        "استخلاص المحتوى من ملفات PDF وCSV بالذكاء الاصطناعي",
        "تحليل الفجوات بالذكاء الاصطناعي",
        "إدارة شواهد الاعتماد وإعادة استخدامها",
      ],
    },
    featureIcons: ["builder", "gauge", "compare", "matrix", "extract", "gap", "evidence"],
    contribution: {
      en: [
        "Designed and implemented accreditation builder interfaces.",
        "Contributed to accreditation comparison and standards mapping features.",
        "Integrated OpenAI APIs for extracting chapters and standards from documents.",
        "Tested AI-powered gap analysis.",
        "Updated database schemas and relationships.",
        "Assisted with backend development and system testing.",
        "Prepared project management plans and user manuals.",
      ],
      ar: [
        "تصميم وتنفيذ واجهات أداة بناء برامج الاعتماد.",
        "المساهمة في خصائص مقارنة الاعتمادات والربط بين المعايير.",
        "دمج واجهات OpenAI البرمجية لاستخلاص الفصول والمعايير من المستندات.",
        "اختبار تحليل الفجوات المدعوم بالذكاء الاصطناعي.",
        "تحديث مخططات قاعدة البيانات وعلاقاتها.",
        "المساعدة في تطوير الواجهة الخلفية واختبار النظام.",
        "إعداد خطط إدارة المشروع وأدلة المستخدم.",
      ],
    },
    note: trainingNote,
    training: true,
    technologies: [...hospitalStack, "OpenAI API"],
    links: [trainingSamples],
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

export const projectNumber = (slug: string) =>
  String(projects.findIndex((project) => project.slug === slug) + 1).padStart(2, "0");
