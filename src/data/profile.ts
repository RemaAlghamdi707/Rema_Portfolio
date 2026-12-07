import type { Localized } from "@/lib/i18n";

export const profile = {
  brand: { en: "REMA.", ar: "ريما." },
  name: { en: "Rema Khalid Alghamdi", ar: "ريما خالد الغامدي" },
  title: { en: "Software Engineer", ar: "مهندسة برمجيات" },
  location: { en: "Makkah, Saudi Arabia", ar: "مكة المكرمة، المملكة العربية السعودية" },
  email: "remakhalid83@gmail.com",
  github: "https://github.com/RemaAlghamdi707",
  linkedin: "https://www.linkedin.com/in/remakhalid",
  /** Put the PDF(s) in public/documents; the download buttons then appear on the next build. */
  cv: {
    en: "/documents/rema-alghamdi-cv.pdf",
    ar: "/documents/rema-alghamdi-cv-ar.pdf",
  },
  /** Each entry is one line of the hero headline. */
  headline: {
    en: ["Engineering", "ideas into", "digital reality."],
    ar: ["أحوّل الأفكار", "إلى واقع رقمي."],
  } satisfies Localized<string[]>,
  intro: {
    en: "Software Engineer with practical experience in full-stack web development, requirements analysis, and problem-solving, focused on building efficient and user-friendly software solutions.",
    ar: "مهندسة برمجيات بخبرة عملية في تطوير تطبيقات الويب المتكاملة وتحليل المتطلبات وحل المشكلات التقنية، مع التركيز على بناء حلول برمجية فعّالة وسهلة الاستخدام.",
  },
  about: {
    en: [
      "I'm Rema Khalid Alghamdi, a Software Engineering graduate from Umm Al-Qura University with practical experience in full-stack web development.",
      "During my cooperative training at King Abdulaziz Hospital, I contributed to developing and enhancing internal healthcare systems, working across frontend development, backend development, database design, and system integration.",
      "I'm interested in understanding software requirements, solving technical problems, and transforming ideas into practical, user-friendly software solutions.",
    ],
    ar: [
      "أنا ريما خالد الغامدي، خريجة هندسة البرمجيات من جامعة أم القرى، ولدي خبرة عملية في تطوير تطبيقات الويب المتكاملة.",
      "خلال تدريبي التعاوني في مستشفى الملك عبد العزيز، ساهمت في تطوير وتحسين الأنظمة الإلكترونية الداخلية، وعملت على تطوير الواجهات الأمامية والخلفية وتصميم قواعد البيانات وتكامل الأنظمة.",
      "أهتم بتحليل المتطلبات البرمجية وحل المشكلات التقنية وتحويل الأفكار إلى حلول برمجية عملية وسهلة الاستخدام.",
    ],
  } satisfies Localized<string[]>,
  languages: [
    { name: { en: "Arabic", ar: "العربية" }, level: { en: "Native", ar: "اللغة الأم" } },
    { name: { en: "English", ar: "الإنجليزية" }, level: { en: "Intermediate", ar: "متوسط" } },
  ],
};
