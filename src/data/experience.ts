import type { Localized } from "@/lib/i18n";

export interface Experience {
  id: string;
  organization: Localized;
  department?: Localized;
  position: Localized;
  period: Localized;
  location: Localized;
  responsibilities: Localized<string[]>;
  highlights?: { value: string | Localized; label: Localized }[];
  /** Slugs from projects.ts delivered during this role. */
  projects?: string[];
  links: { label: Localized; url: string }[];
}

const makkah = { en: "Makkah, Saudi Arabia", ar: "مكة المكرمة، السعودية" };

export const experience: Experience[] = [
  {
    id: "kaah",
    organization: { en: "King Abdulaziz Hospital", ar: "مستشفى الملك عبد العزيز" },
    department: { en: "Digital Health Department", ar: "إدارة الصحة الرقمية" },
    position: { en: "Software Engineering Intern", ar: "متدربة في هندسة البرمجيات" },
    period: { en: "August 3, 2025 – November 13, 2025", ar: "3 أغسطس 2025 – 13 نوفمبر 2025" },
    location: makkah,
    responsibilities: {
      en: [
        "Contributed to the full-stack development and enhancement of four internal hospital web systems.",
        "Worked on frontend development, backend services, database design, and REST API integration.",
        "Participated in requirements analysis, system testing, and internal deployment.",
        "Prepared user manuals and project management documentation.",
        "Provided technical support and assisted with hardware, software, and network troubleshooting.",
        "Collaborated with the development team using GitHub.",
      ],
      ar: [
        "المساهمة في التطوير المتكامل وتحسين أربعة أنظمة ويب داخلية في المستشفى.",
        "العمل على الواجهات الأمامية وخدمات الواجهة الخلفية وتصميم قواعد البيانات وربط واجهات REST البرمجية.",
        "المشاركة في تحليل المتطلبات واختبار الأنظمة والنشر الداخلي.",
        "إعداد أدلة المستخدم ووثائق إدارة المشاريع.",
        "تقديم الدعم الفني والمساعدة في معالجة أعطال الأجهزة والبرامج والشبكات.",
        "التعاون مع فريق التطوير باستخدام GitHub.",
      ],
    },
    highlights: [
      { value: "4", label: { en: "Internal web systems", ar: "أنظمة ويب داخلية" } },
      { value: { en: "Over 3 months", ar: "أكثر من 3 أشهر" }, label: { en: "Training duration", ar: "مدة التدريب" } },
      { value: "Full-Stack", label: { en: "Development", ar: "تطوير متكامل" } },
    ],
    projects: ["shift-management", "unified-links-portal", "quality-management", "standards-management"],
    links: [
      {
        label: { en: "Work samples", ar: "نماذج من الأعمال" },
        url: "https://github.com/RemaAlghamdi707/Hospital_Internship_Work_Samples",
      },
    ],
  },
  {
    id: "moh",
    organization: { en: "Ministry of Health", ar: "وزارة الصحة" },
    position: { en: "Volunteer UI Designer", ar: "مصممة واجهات متطوعة" },
    period: { en: "November 2024", ar: "نوفمبر 2024" },
    location: makkah,
    responsibilities: {
      en: [
        "Designed user interface screens using Figma for a health awareness initiative.",
        "Applied UI/UX design principles with a focus on usability, clear content presentation, and visual consistency.",
      ],
      ar: [
        "تصميم شاشات واجهة المستخدم باستخدام Figma لمبادرة توعوية صحية.",
        "تطبيق مبادئ تصميم UI/UX مع التركيز على سهولة الاستخدام ووضوح عرض المحتوى والاتساق البصري.",
      ],
    },
    links: [
      {
        label: { en: "Figma design", ar: "تصميم Figma" },
        url: "https://www.figma.com/design/jgkyeW3L5cZG9O1cZnuo9b/Untitled?node-id=0-1",
      },
    ],
  },
];
