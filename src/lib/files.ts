import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { profile } from "@/data/profile";
import type { Locale } from "./i18n";

/**
 * Server-only. Images and documents are picked up from /public when they exist,
 * so nothing broken or empty is ever shown for a file that has not been added.
 */

export interface PublicImage {
  /** URL with a content hash, so a replaced file is never served from the image cache. */
  src: string;
  width: number;
  height: number;
}

/** Contents of a file under /public, or null. */
function readPublic(url: string): Buffer | null {
  const file = path.join(process.cwd(), "public", url);
  try {
    // Exact, case-sensitive name: Windows would accept "Cover.PNG", the Linux host would not.
    if (!readdirSync(path.dirname(file)).includes(path.basename(file))) return null;
    const data = readFileSync(file);
    return data.length > 0 ? data : null;
  } catch {
    return null;
  }
}

/** A PNG under /public with its natural size, or null when missing or not really a PNG. */
export function getImage(url: string): PublicImage | null {
  const data = readPublic(url);
  if (!data) return null;
  if (data.length < 24 || data.toString("latin1", 1, 4) !== "PNG") {
    console.warn(`Skipped ${url}: not a PNG file. Save it as PNG instead of only renaming it.`);
    return null;
  }
  const hash = createHash("sha1").update(data).digest("hex").slice(0, 8);
  return { src: `${url}?v=${hash}`, width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
}

/** The optional images in public/images/projects/<slug>/. */
export function getProjectImages(slug: string) {
  const image = (name: string) => getImage(`/images/projects/${slug}/${name}.png`);
  return {
    cover: image("cover"),
    gallery: ["screenshot-01", "screenshot-02"].map(image).filter((item) => item !== null),
    mobile: image("mobile"),
  };
}

/** The CV URL only when the PDF exists, so the download buttons stay hidden until then. */
export function getCvUrl(locale: Locale): string | null {
  return [profile.cv[locale], profile.cv.en].find((url) => readPublic(url)) ?? null;
}
