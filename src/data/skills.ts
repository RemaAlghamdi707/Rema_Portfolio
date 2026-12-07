import type { Localized } from "@/lib/i18n";

export interface SkillGroup {
  id: string;
  title: Localized;
  /** A plain string is shown as-is in both languages (technology names). */
  skills: (string | Localized)[];
  /** Tile width in the 12-column bento grid; "aside" sits apart below it. */
  size: "feature" | "narrow" | "medium" | "full" | "aside";
}

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    title: { en: "Programming & Development", ar: "البرمجة والتطوير" },
    skills: ["Java", "Python", "JavaScript", "Flutter"],
    size: "feature",
  },
  {
    id: "frontend",
    title: { en: "Frontend Development", ar: "تطوير الواجهات الأمامية" },
    skills: ["HTML", "CSS", "React.js"],
    size: "narrow",
  },
  {
    id: "backend",
    title: { en: "Backend Development", ar: "تطوير الواجهات الخلفية" },
    skills: ["Node.js", "Express.js", "NestJS", "REST APIs"],
    size: "medium",
  },
  {
    id: "engineering",
    title: { en: "Software Engineering", ar: "هندسة البرمجيات" },
    skills: [
      "UML",
      { en: "Requirements Analysis", ar: "تحليل المتطلبات" },
      { en: "System Design", ar: "تصميم الأنظمة" },
      { en: "Software Testing", ar: "اختبار البرمجيات" },
      { en: "Project Documentation", ar: "توثيق المشاريع" },
    ],
    size: "feature",
  },
  {
    id: "databases",
    title: { en: "Databases", ar: "قواعد البيانات" },
    skills: ["MySQL", { en: "Database Design", ar: "تصميم قواعد البيانات" }],
    size: "narrow",
  },
  {
    id: "ai",
    title: { en: "AI & Integrations", ar: "الذكاء الاصطناعي والتكامل" },
    skills: ["OpenAI API", "SendGrid"],
    size: "medium",
  },
  {
    id: "tools",
    title: { en: "Development Tools", ar: "أدوات التطوير" },
    skills: ["GitHub", "Figma", "Visual Studio Code", { en: "Version Control", ar: "إدارة الإصدارات" }],
    size: "full",
  },
  {
    id: "professional",
    title: { en: "Professional Skills", ar: "المهارات المهنية" },
    skills: [
      { en: "Problem Solving", ar: "حل المشكلات" },
      { en: "Analytical Thinking", ar: "التفكير التحليلي" },
      { en: "Teamwork", ar: "العمل الجماعي" },
      { en: "Attention to Detail", ar: "الاهتمام بالتفاصيل" },
    ],
    size: "aside",
  },
];
