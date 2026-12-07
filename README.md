# Rema Khalid Alghamdi — Portfolio

Bilingual (English / Arabic) portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, GSAP, Motion and Lucide. Fully static: no backend, database, analytics or tracking.

## Run

```bash
npm install
npm run dev        # http://localhost:3000  (Arabic: /ar)
npm run lint
npm run typecheck
npm run build && npm start
```

## Edit content

| What | Where |
| --- | --- |
| Name, links, hero, about, languages | `src/data/profile.ts` |
| Projects | `src/data/projects.ts` |
| Experience | `src/data/experience.ts` |
| Skills | `src/data/skills.ts` |
| Education | `src/data/education.ts` |
| Certificates | `src/data/certifications.ts` |
| Interface text | `src/locales/en.ts`, `src/locales/ar.ts` |
| Colors, type, motion | `src/styles/globals.css` |

### Add a project
Add an object to the `projects` array. Its page (`/projects/<slug>`), numbering, sitemap entry and home card are generated. Choose `layout` (`lead`, `highlight`, `compact`), a cover `motif` and one `featureIcons` name per feature. Set `training: true` to list it under the cooperative training group, and `live: true` on the link to a deployed site.

### Add a certificate
Add an object to the `certificates` array with `kind: "certification"` or `"recognition"`. Link an online certificate with `url`, or point `image` at a PNG in `public/images/certificates/`.

## Add images and files

Drop a file in the right folder with the exact name. No code changes are needed, and anything missing is simply not shown.

| File | Where it appears | Suggested size |
| --- | --- | --- |
| `public/images/projects/<slug>/cover.png` | Project card and case study (replaces the abstract artwork) | 1600×1000 |
| `public/images/projects/<slug>/screenshot-01.png` | Case study gallery, click to enlarge | 1600×1000 |
| `public/images/projects/<slug>/screenshot-02.png` | Case study gallery (optional) | 1600×1000 |
| `public/images/projects/<slug>/mobile.png` | Phone frame in the case study; for Rahhal also on the home page (optional) | 390×844 ratio |
| `public/images/certificates/hospital-appreciation.png` | "View Certificate" button on the appreciation card | Full scan |
| `public/documents/rema-alghamdi-cv.pdf` | "Download CV" in the hero and contact sections | PDF |
| `public/documents/rema-alghamdi-cv-ar.pdf` | Arabic pages use this instead, if present (optional) | PDF |

`<slug>` is one of `rahhal`, `shift-management`, `unified-links-portal`, `quality-management` (QMS) or `standards-management` (QSMS).

- **Names are exact and lowercase.** Windows hides extensions by default, so a file can end up as `cover.png.png`. In File Explorer choose View → Show → File name extensions to check.
- **Images must be real PNG files.** Renaming a `.jpg` to `.png` is not enough; the build warns and skips it.
- **Cards crop covers** to fit, keeping the top edge. Keep what matters near the top and centre. Enlarged images are never cropped.
- **To update**, overwrite the file with the same name. **To remove**, delete it.
- **When changes show:** with `npm run dev`, refresh the page. The live site updates after the files are committed, pushed and rebuilt.

**Before adding anything, remember this repository is public.** Publish only approved images with no staff or patient data and no internal URLs (check browser address bars). Review the certificate for names, signatures or ID numbers that should not be public, and remove the phone number, address and birth date from the CV.

## Deploy to Vercel
Import the repository in Vercel; the Next.js preset needs no extra settings. For a custom domain, set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) so canonical URLs, sitemap and social previews use it.

## Structure
`src/app` routes · `src/components` (layout, sections, projects, ui) · `src/data` content · `src/locales` UI text · `src/lib` helpers.

English is served at `/`, Arabic at `/ar` (see the rewrites in `next.config.ts`). The language choice is kept in a `lang` cookie.
