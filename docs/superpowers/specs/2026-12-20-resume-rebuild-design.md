# Resume rebuild: ystasearea single-page design

## Intent
Replace the outdated multi-page personal site with one static résumé page that shows professional depth as a .NET Software Engineer. Readers: recruiters and engineers skimming in under a minute.

## Goals
- One page, pure front end, Vue 3 + TypeScript + Vite, no router, no serverless, no third-party API calls.
- All content in one typed file; components only render it.
- BEM CSS only. Light, document-like layout, one accent colour, narrow reading column (~720px), print-friendly.
- No decorative motion. Only hover/focus states.
- Content accurate against `CAREER_EXPERIENCE_DISCOVERY.md`.

## Non-goals
- Vietnamese/i18n, dark mode, theme toggle.
- Tools pages, welcome splash, quote/pet widgets, CV generator.
- Backend, analytics, CMS.

## Anti-goals
- Claims without evidence (Docker, Next.js, PostgreSQL, Copilot, "built CI/CD", unmerged work as shipped).
- Internal system/client names. Phone number on page. Unverified metrics.

## Decisions (from user)
- Delete everything off-purpose: `src/features/tools`, `WelcomeView`, `api/`, `legacy/`, `lol-stat.md`, pet/quote services, unused images, `vue-router`, i18n files.
- Positioning: **.NET Software Engineer** (backend first, Vue/TS as supporting).
- English only. Light minimal "document" style.
- Mantu: **Software Engineer, Oct 2024 – Present**.
- No performance numbers; describe method (set-based queries, no-tracking, byte-identical output check).
- Contact: email `minhdangwork1409@gmail.com`, LinkedIn `https://www.linkedin.com/in/dangminhnguyen1409/`, GitHub `https://github.com/DangMinh14` (kept from old site). No phone. Old Gmail and old LinkedIn URL are removed everywhere.
- Keep a Hero section with a profile photo; photo will be replaced with a new one 
  Source: `C:\Users\minhd\AppData\Local\Temp\claude\d53f9617e2fd0623\7d1caf77-acca-4ee0-82aa-c4cba65e34bd\images\1.jpg` (portrait, ~1562x1960, face upper-centre). Temp path: copy into `src/assets/images/` before it is cleared; crop 4:5, resize ~800px wide, under ~200KB.
- Skills exclude Docker, Next.js, PostgreSQL.
- Keep "2+ years" (official employment start counts over 2 years).
- Projects described generically.

## Approaches considered
1. **Section components + one typed content file** (chosen, my call). Small, testable, easy to edit content.
2. Single `App.vue` with inline content. Fewer files, but content and markup mix.
3. Markdown-driven content. Extra tooling; not needed.

## Visual design (design-taste pass)
Design read: developer portfolio for recruiters and engineers, calm document language, native CSS with BEM. Dials: variance 5, motion 2, density 3-4. Project rules (Vue, BEM, light only, no decorative motion) override the skill's React/Tailwind/dark-mode defaults.

- Palette (one accent, locked): cool off-white `#f6f7f9` page, white surfaces, ink `#14181d`, muted `#5b6570`, hairline `#dfe3e8`, deep emerald accent `#047857` (continuity with current site). No pure black or white text, no beige family.
- Type: Geist + Geist Mono, self-hosted through `@fontsource-variable/*` (one new dependency, replaces Be Vietnam Pro and JetBrains Mono). Mono only for dates and tags. Body 17px, 65ch max, headings tight but not oversized.
- Shape lock: cards and photo 12px, buttons 8px, tags 6px. Shadows none; 1px hairlines only.
- Layout: 960px container, hero is a 2-column split (text left, 4:5 photo right) that fits the first viewport, stacks on mobile.
- Experience: sticky left column (role, dates), right column bullets grouped by theme.
- Selected work: asymmetric grid, first item wide, four smaller; no numbering, no pills on images.
- Skills: grouped 2-column definition lists, not a long bullet list.
- Nav: one slim line (about 56px) with anchor links, current section highlighted via IntersectionObserver. No `scroll` listeners.
- Motion: 150ms colour/underline transitions on hover and focus only. Visible `:focus-visible` rings. Respect `prefers-reduced-motion`.
- Rules: zero em-dashes in copy, no decorative dots, no scroll cue, no scroll-reveal, at most one eyebrow per three sections, one contact label (hero "Email me"; the Contact section lists links only). Availability line in hero is plain text.
- Accessibility: WCAG AA contrast on all text and buttons, semantic landmarks, skip link, alt text on photo, print stylesheet (hide nav, black on white).

## Page structure
Hero (photo, name, role, location, summary line, CV / LinkedIn / GitHub / email; flat, no tilt, no glass, no pulsing dot) → Summary → Experience (Mantu, grouped by theme) → Selected work (5 items: problem, what I did, outcome) → Side projects (Ystask, The Noir, from the current CV; stack tags may name Next.js/PostgreSQL as project facts) → Skills (Backend, Data, Frontend, Testing, Delivery) → Earlier experience (MindX, FPT Software Academy, Otrafy) → Education (Ton Duc Thang University, Bachelor's in Computer Networks and Data Communications, 2020-2024, GPA 3.2/4.0; languages: Vietnamese native, English B1-B2, TOEIC L&R 720) → footer.

Selected work (generic wording): HR offboarding module end to end; scheduler endpoints extracted from a .NET Framework MVC monolith to a .NET API; master-data API v2 migration under deadline; hourly sync job redesigned with SQL application lock; international-mobility module rebuilt as .NET 10 Clean Architecture API + Vue 3 SPA.

## Constraints
- Stack kept: Vue 3.5, TS, Vite, Vitest. Drop `vue-router`; drop `@vueuse/core` and Font Awesome if unused after rewrite.
- CI (`.github/workflows/ci.yml`) must still pass: typecheck + tests + build.
- Remove stale specs/plans under `docs/superpowers` for old home design.

## UI verification (user-authorised)
User allows the built-in Browser pane to run the app locally (`.claude/launch.json` config `dev`). The user checks UI bugs often, so before claiming done, verify in the pane: scroll behaviour (sticky columns, nav highlight, anchor offset under the nav), window resize (about 1440, 1024, 768, 375 wide, and short heights), hero fitting the first viewport, no horizontal overflow, focus rings, print preview. Report any layout bug found, do not hide it.

## Left to builder
- Colour values, font choice (one family), exact spacing scale.
- Component split and BEM block names.
- CV file: replace `src/assets/documents/*.pdf` with the current CV (`C:\CV\Nguyen Minh Dang CV SE.pdf`) once user confirms it is the one to publish.
- Experience bullets: derive from report §3 and §8, High confidence items only.

## Confirmed by user
- Hero keeps availability line and "2+ years" stat, flat, no animation.
- Earlier-experience dates: MindX Mar–Sep 2024, FPT May–Jul 2024, Otrafy Jul–Oct 2023.
- Published CV: `C:\CV\Nguyen Minh Dang CV SE.pdf`.
