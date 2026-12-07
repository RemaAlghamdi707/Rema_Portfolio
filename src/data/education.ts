import type { Localized } from "@/lib/i18n";

export interface Education {
  id: string;
  university: Localized;
  degree: Localized;
  period: Localized;
  location: Localized;
  gpa: { value: string; scale: string };
}

export const education: Education[] = [
  {
    id: "uqu",
    university: { en: "Umm Al-Qura University", ar: "جامعة أم القرى" },
    degree: { en: "Bachelor of Software Engineering", ar: "بكالوريوس هندسة البرمجيات" },
    period: { en: "August 2022 – June 2026", ar: "أغسطس 2022 – يونيو 2026" },
    location: { en: "Makkah, Saudi Arabia", ar: "مكة المكرمة، السعودية" },
    gpa: { value: "3.73", scale: "4.00" },
  },
];
