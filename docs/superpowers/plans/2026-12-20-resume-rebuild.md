# Resume Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the multi-page site with one static résumé page for a .NET Software Engineer.

**Architecture:** `App.vue` composes section components under `src/components/`. All copy lives in `src/content/profile.ts` (typed). Global tokens and base styles in `src/styles/`; each component owns scoped BEM CSS.

**Tech Stack:** Vue 3.5, TypeScript, Vite 7, Vitest + @vue/test-utils, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`.

**Spec:** `docs/superpowers/specs/2026-12-20-resume-rebuild-design.md`

## Global Constraints

- English only, light theme only, no router, no network calls at runtime.
- BEM class names (`block__element--modifier`), no utility classes, no comments that restate code.
- Accent `#047857`; page `#f6f7f9`; ink `#14181d`; muted `#5b6570`; hairline `#dfe3e8`.
- Radius: cards/photo 12px, buttons 8px, tags 6px. No shadows.
- No em-dash or en-dash in visible copy. No decorative dots. No scroll listeners (IntersectionObserver only).
- Transitions only on hover/focus, 150ms, disabled under `prefers-reduced-motion: reduce`.
- Contact: `minhdangwork1409@gmail.com`, `https://www.linkedin.com/in/dangminhnguyen1409/`, `https://github.com/DangMinh14`. No phone on the page.
- Mantu: Software Engineer, Oct 2024 - Present. "2+ years". No performance numbers.
- No Docker / Next.js / PostgreSQL in Skills. Internal system names never shown.
- `npm run test` (typecheck + vitest) and `npm run build` pass after every task; commit after every task.

## Review Focus

- Narrow phones (320-375px): no horizontal overflow from long tags, links or the nav. Test: `App` has no element wider than viewport (checked in browser pane).
- Anchor jumps land below the sticky nav (`scroll-margin-top`). Checked in browser pane.
- Short viewports (height ~600px): hero still shows name, role and CTAs without clipping.
- Copy contains no `—` / `–`. Test in `profile.spec.ts`.
- Print: nav and buttons hidden, text black on white.

---

### Task 1: Clean slate

**Files:**
- Delete: `src/features/`, `src/views/`, `src/router/`, `src/services/`, `src/composables/`, `src/i18n/`, `src/content/translations.ts`, `src/components/` (all), `src/styles/*`, `src/app.css`, `api/`, `legacy/`, `lol-stat.md`, `.github/copilot-instructions.md`, old specs/plans for home design, unused images (`Dang-bg.JPG`, `Dang.jpg`, `DangHome.jpg`, flags, `chibi.png`, `peach-blossom.png`, `vue.svg`), `public/vite.svg`, old CV PDF.
- Modify: `src/main.ts` (no router), `src/App.vue` (placeholder `<main>`), `vite.config.js` (drop proxy), `index.html` (drop CDN links, title "Minh Dang | .NET Software Engineer", meta description), `tsconfig.typecheck.json` (include `src/**/*.ts`, `src/**/*.vue`), `package.json` (remove `vue-router`, `@vueuse/core`; name `ystasearea`).

- [ ] Delete files, update config. `npm install`.
- [ ] `npm run test` passes (vitest `--passWithNoTests` if no specs), `npm run build` passes.
- [ ] Commit `chore: remove tools, router, widgets and legacy content`.

### Task 2: Content model, tokens, fonts, photo

**Files:**
- Create: `src/content/profile.ts`, `src/content/__tests__/profile.spec.ts`, `src/styles/tokens.css`, `src/styles/base.css`, `src/assets/images/hero.jpg` (4:5, 800px wide, under 200KB), `public/cv-nguyen-minh-dang.pdf` (copy of `C:\CV\Nguyen Minh Dang CV SE.pdf`).
- Modify: `src/main.ts` imports fonts + styles.

**Interfaces (Produces):**
```ts
export type Link = { label: string; href: string }
export type Role = { company: string; title: string; period: string; location?: string; summary?: string; highlights: string[] }
export type Work = { title: string; context: string; problem: string; approach: string; outcome: string; stack: string[] }
export type SideProject = { title: string; description: string; stack: string[]; links: Link[] }
export type SkillGroup = { name: string; items: string[] }
export type Profile = {
  name: string; role: string; location: string; availability: string; years: string
  summary: string; email: string; links: Link[]; cv: string
  experience: Role[]; selectedWork: Work[]; sideProjects: SideProject[]
  skills: SkillGroup[]; earlier: Role[]
  education: { school: string; degree: string; period: string; note?: string }
  languages: string[]
}
export const profile: Profile
```

- [ ] Test `profile.spec.ts`: every string in `profile` (deep walk) has no `—` or `–`; `profile.email === 'minhdangwork1409@gmail.com'`; links contain LinkedIn and GitHub URLs above; `selectedWork.length === 5`; skills items exclude `Docker`, `Next.js`, `PostgreSQL`. Run, expect FAIL.
- [ ] Write `profile.ts` from spec + current CV. Run, expect PASS.
- [ ] Tokens/base CSS per Global Constraints; photo via `npx sharp-cli` in scratchpad (crop 4:5 top-weighted).
- [ ] test + build pass. Commit `feat: add profile content, design tokens and fonts`.

### Task 3: Nav + Hero

**Files:** Create `src/components/SiteNav.vue`, `src/components/HeroSection.vue`, `src/components/__tests__/HeroSection.spec.ts`. Modify `src/App.vue`.

- SiteNav: sticky, height 56px, brand left, anchors `#experience #work #skills #education #contact` right; active link via IntersectionObserver on `section[id]`, `aria-current="true"`. Below 640px anchors scroll horizontally inside the nav (no wrap, no overflow of page).
- Hero: 2 columns (≥ 768px `1.4fr 1fr`), photo `<img>` with width/height attrs, `fetchpriority="high"`. Text: name (h1), role, summary (≤ 20 words visible lead), availability + years line, buttons "Email me" (primary, mailto) and "Download CV" (secondary), plus LinkedIn/GitHub text links.
- [ ] Test: renders `profile.name` in `h1`, mailto href, CV link has `download`, img alt non-empty. FAIL then PASS.
- [ ] Browser check 1440/1024/768/375 and 1280x600. Commit `feat: add nav and hero`.

### Task 4: Experience + Selected work + Side projects

**Files:** Create `ExperienceSection.vue`, `WorkSection.vue`, `__tests__/sections.spec.ts`.

- Experience: grid `14rem 1fr`; left column sticky (`top: 72px`) with company/title/period; right list of highlights. Single column < 768px, not sticky.
- Work: grid, first card spans full width; remaining 4 in 2 columns; each card shows title, context, problem/approach/outcome as short `dl`, stack tags. Side projects below as compact rows with links (`target="_blank" rel="noreferrer"`).
- [ ] Test: renders 5 work cards, side project links open in new tab. FAIL then PASS. Browser check. Commit `feat: add experience and work sections`.

### Task 5: Skills, earlier experience, education, contact/footer

**Files:** Create `SkillsSection.vue`, `BackgroundSection.vue` (earlier roles + education + languages), `ContactSection.vue`; extend `sections.spec.ts`.

- Skills: `dl` groups in 2 columns (1 on mobile).
- Contact: heading + email/LinkedIn/GitHub/CV links, small footer line with year.
- [ ] Test: skill group names rendered, contact has no phone pattern. Browser check. Commit `feat: add skills, background and contact sections`.

### Task 6: Polish

- Skip link, `scroll-margin-top`, focus rings, print stylesheet, reduced motion, favicon kept.
- [ ] Full browser pass (scroll, resize, overflow check via `document.documentElement.scrollWidth <= innerWidth`). Fix found bugs. Commit `style: accessibility and print polish`.
