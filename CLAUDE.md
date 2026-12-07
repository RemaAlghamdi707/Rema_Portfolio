@AGENTS.md

# Rema Portfolio: project requirements

Personal portfolio of Rema Khalid Alghamdi, Software Engineer. Audience: recruiters and software teams.
All approved personal content (bilingual) lives in `src/data/` and `src/locales/`. Those files are the source of truth.

## Hard rules
- Never invent personal information, experience, projects, skills, certificates, results or statistics.
- No phone number, age, birth date or home address.
- Do not commit, push or deploy without the owner's approval. Do not change the Git remote or create a nested project folder.
- Public repository: no .env files, API keys, training reports, hospital documents, staff or patient data, internal URLs.
- No unapproved screenshots of internal systems, no stock or AI-generated images posing as project UIs, no fake portraits.
- Rahhal is a team project. Hospital work is a contribution within cooperative training; QMS was an existing system that was extended. Only QSMS (and Rahhal) use AI.
- The certificate of appreciation is recognition, not a course or professional certification.

## Stack
Next.js App Router, strict TypeScript, Tailwind, GSAP + ScrollTrigger (scroll effects), Framer Motion via `motion` (small UI interactions; never the same animation as GSAP), Lucide, next/font, next/image, ESLint, npm.
No backend, database, auth, contact form, analytics, tracking, UI kits, Redux, jQuery, or Three.js/WebGL.

## Design
Minimal luxury, editorial, Swiss typography. Light only.
Colors: paper #F8F7F4, ink #151515, accent #7955D9 (sparingly), soft #E9E3F5, secondary #777777 (darkened for contrast), white.
Fonts: Space Grotesk (headings), Inter (body), IBM Plex Sans Arabic.
Avoid: dark/neon/terminal looks, many gradients, glassmorphism, identical cards, random decoration, dashboard or template feel, long loading screens, custom cursors, scroll hijacking.

## Behaviour
- Home order: nav, hero, about, selected work, experience, skills, education, certifications, contact, footer. Case study per project at /projects/[slug].
- English default at `/`, Arabic at `/ar` with RTL; language choice is remembered.
- CV buttons show only when the PDF exists. Email is mailto + copy button.
- Skills: no percentages, bars, stars or levels.
- Respect prefers-reduced-motion; clean up ScrollTriggers.
- Check 1440, 1280, 768, 390 and 320 px: no horizontal overflow.
- Adding a project or certificate must only need a data-file edit.

## Checks
`npm run lint`, `npx tsc --noEmit`, `npm run build`. Never claim Lighthouse scores without measuring.
