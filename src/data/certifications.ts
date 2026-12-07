import type { Localized } from "@/lib/i18n";

export interface Certificate {
  id: string;
  /** "recognition" is a letter of appreciation, not a course or professional certificate. */
  kind: "certification" | "recognition";
  title: Localized;
  issuer: Localized;
  year: number;
  description?: Localized;
  url?: string;
  /** Approved PNG scan under /public/images/certificates; its button appears once the file exists. */
  image?: string;
}

/** Add a new entry here and it appears on the site; no component changes needed. */
export const certificates: Certificate[] = [
  {
    id: "udemy-se101",
    kind: "certification",
    title: {
      en: "Software Engineering 101: Plan and Execute Better Software",
      ar: "Software Engineering 101: Plan and Execute Better Software",
    },
    issuer: { en: "Udemy", ar: "Udemy" },
    year: 2025,
    url: "https://www.udemy.com/certificate/UC-d1ce187e-ed83-4adb-b2ea-6bb303b3e988/",
  },
  {
    id: "kaah-appreciation",
    kind: "recognition",
    title: { en: "Certificate of Appreciation", ar: "شهادة شكر وتقدير" },
    issuer: { en: "King Abdulaziz Hospital", ar: "مستشفى الملك عبد العزيز" },
    year: 2025,
    description: { en: "Cooperative Training Recognition.", ar: "تقديرًا للتدريب التعاوني." },
    image: "/images/certificates/hospital-appreciation.png",
  },
];
