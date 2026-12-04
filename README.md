# amithasannurnabi.com — Portfolio v2

Next.js 15 · TypeScript · Tailwind CSS v4 · Framer Motion · React Three Fiber · Lenis

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production check
```

Deploy: Netlify builds every push to `main` (settings in `netlify.toml`).

## SEO and link previews

- Page titles, descriptions, canonical URLs and share cards: `lib/seo.ts` (`pageMeta()`), used by every page.
- Structured data for Google (Person, WebSite, BlogPosting, CreativeWork): `components/JsonLd.tsx`.
- Share cards for case studies and blog posts live in `public/img/og/`. After adding or renaming a project or post, run `npm run og` (needs Google Chrome) and commit the new images.

## Design system (3 colors only)

| Token | Hex | Used for |
|---|---|---|
| `paper` | `#FFFFFF` | background |
| `ink` | `#111827` | all text & UI (use `ink/60`, `ink/10` for muted text & lines) |
| `cobalt` | `#2747F5` | highlights: CTAs, key numbers, links, active states |

Fonts: Inter Tight (headlines) + Inter (body), self-hosted via `@fontsource`.

## Where things live

| What | File |
|---|---|
| All content (projects, skills, timeline, testimonials, links) | `lib/data.ts` |
| Blog posts | `lib/posts.ts` |
| Eye-tracking hero | `components/EyeHero.tsx` (+ `public/img/portrait.webp`, `irisL.png`, `irisR.png`) |
| 3D Neural Constellation | `components/NeuralConstellation.tsx`, `components/ConstellationSection.tsx` |
| Charts (skill bars, radar, timeline, case-study charts) | `components/Charts.tsx` |
| Project cover art | `components/ProjectCover.tsx` |

## ⚑ Placeholders to replace

Every placeholder shows a dashed blue **⚑ badge** on the site. Search the code for `flag: true`, `<Flag` and `⚑`.
When everything is real, set `showFlags: false` in `lib/data.ts` to hide all badges at once.

- [x] **Case study numbers** — confirmed by Amit (Dec 2026). FB automation and Spiros numbers are Amit's; architecture speed numbers measured with Google PageSpeed (desktop score 100, 1.0 s first load on mobile).
- [x] **Project covers** — real screenshots, Amit's own images, one Unsplash photo (v1) and one CC BY 4.0 diagram (cnn, credit shown on the card).
- [x] **Jet engine plot** — real "Actual vs Predicted RUL" plot from the final report (`public/img/work/jet-rul.webp`).
- [x] **Testimonials** — 3 real reviews.
- [x] **Client products shipped** — 3.
- [x] **Freelance start year** — 2025.
- [x] **Location line** — "Seoul, South Korea" (confirmed by Amit).
- [ ] **Skill levels** — Amit's own estimates.
- [x] **Team size (jet engine) and project durations** — confirmed by Amit.
- [ ] **CV** — add `public/cv.pdf` if wanted.
- [ ] **Blog posts** — written from your projects; review wording and dates.

## Changing the portrait

The hero photo is split into layers: a base face with the irises removed, plus one small iris image per eye.
If you change the photo, the eye positions in `EyeHero.tsx` (`EYES`) must be re-measured. Ask Claude to redo it.
