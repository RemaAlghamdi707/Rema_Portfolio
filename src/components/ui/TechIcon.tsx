import {
  ClipboardList, CodeXml, Database, DraftingCompass, FileText, FlaskConical, GitBranch, Lightbulb,
  type LucideIcon, Mail, Puzzle, ScanEye, Sparkles, Users, Webhook, Workflow,
} from "lucide-react";
import { BrandIcon } from "./BrandIcon";
import type { Brand } from "./brandPaths";

/** Keys are the English skill or technology names used in the data files. */
const brands: Record<string, Brand> = {
  Java: "java", Python: "python", JavaScript: "javascript", Flutter: "flutter", HTML: "html",
  CSS: "css", "React.js": "react", "Node.js": "nodejs", "Express.js": "express", NestJS: "nestjs",
  MySQL: "mysql", GitHub: "github", Figma: "figma", "Visual Studio Code": "vscode",
};

/** For concepts, and for brands whose marks are not freely distributed (OpenAI, SendGrid). */
const glyphs: Record<string, LucideIcon> = {
  "REST APIs": Webhook, "OpenAI API": Sparkles, SendGrid: Mail, UML: Workflow,
  "Requirements Analysis": ClipboardList, "System Design": DraftingCompass,
  "Software Testing": FlaskConical, "Project Documentation": FileText, "Database Design": Database,
  "Version Control": GitBranch, "Problem Solving": Puzzle, "Analytical Thinking": Lightbulb,
  Teamwork: Users, "Attention to Detail": ScanEye,
};

/** Unknown names fall back to a neutral code glyph, so new data never needs a component edit. */
export function TechIcon({ name, className = "size-4" }: { name: string; className?: string }) {
  const brand = brands[name];
  if (brand) return <BrandIcon brand={brand} className={className} />;
  const Glyph = glyphs[name] ?? CodeXml;
  return <Glyph aria-hidden="true" className={`shrink-0 ${className}`} />;
}
