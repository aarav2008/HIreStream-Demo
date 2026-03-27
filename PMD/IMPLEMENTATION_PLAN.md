# HP Overseas Job Portal — Implementation Roadmap & Model Assignment Guide

## Model Capability Matrix

| Model | Strengths | Best For | Cost |
|---|---|---|---|
| **Claude Opus** | Deep architectural reasoning, security, complex multi-file refactors | Security overhaul, auth system, database integration | 💰💰💰 |
| **Claude Sonnet** | Strong code generation, good reasoning, balanced | Component rewrites, API routes, accessibility fixes | 💰💰 |
| **Gemini 3.1 High** | Large context, good code gen, broad knowledge | Multi-file refactors, CSS/config changes, testing | 💰💰 |
| **Gemini 3.1 Low** | Fast, cost-efficient, handles simpler tasks | Boilerplate, deletions, simple fixes, copy changes | 💰 |

---

## Implementation Phases (6 Phases, ~15 Sessions)

---

### Phase 1: Security Foundation (P0)
**🔴 Do this FIRST — nothing else matters until auth and security are in place.**

| Task | Model | Why |
|---|---|---|
| 1.1 Implement Passport.js authentication (login/register/session) | **Claude Opus** | Complex multi-file architecture: routes, middleware, session config, password hashing. Security-critical — must get right the first time. |
| 1.2 Add Helmet security headers + CSRF protection | **Sonnet** | Well-documented patterns, but needs correct CSP configuration for the specific stack. |
| 1.3 Add rate limiting (`express-rate-limit`) | **Gemini Low** | Simple middleware addition, straightforward config. |
| 1.4 Fix error handler (remove `throw`, add logging) | **Gemini Low** | Single-line fix + minor restructuring. |
| 1.5 Remove PII from response logging middleware | **Gemini Low** | Small scoped change in `server/index.ts`. |
| 1.6 Add environment variable validation (Zod) | **Sonnet** | Moderate — needs to create `.env.example` + validation schema. |

**Estimated sessions:** 2–3

---

### Phase 2: Database & Data Layer (P0)
**Connect to PostgreSQL, replace in-memory storage, make data real.**

| Task | Model | Why |
|---|---|---|
| 2.1 Connect Drizzle ORM to PostgreSQL (Neon) | **Sonnet** | Drizzle setup is well-documented; needs correct pool config and schema push. |
| 2.2 Rewrite `storage.ts` to use Drizzle DB queries | **Sonnet** | Moderate complexity — CRUD operations across 6 tables. |
| 2.3 Add CHECK constraints, enums, cascade rules to schema | **Sonnet** | SQL schema work — needs careful reasoning about referential integrity. |
| 2.4 Create all CRUD API routes in `routes.ts` | **Claude Opus** | Large task — needs to create 15+ endpoints with validation, auth middleware, and role guards across candidates, jobs, applications, agents, employers. |
| 2.5 Remove `mock-data.ts` and wire dashboards to API | **Gemini High** | Broad refactor across 4 dashboard files — large context window helps. |

**Estimated sessions:** 3–4

---

### Phase 3: Accessibility (WCAG 2.1 AA+) (P0–P1)
**Government mandate — must be compliant.**

| Task | Model | Why |
|---|---|---|
| 3.1 Add `<title>`, meta description, favicon to `index.html` | **Gemini Low** | Simple HTML additions. |
| 3.2 Remove `maximum-scale=1` from viewport | **Gemini Low** | One-line change. |
| 3.3 Fix heading hierarchy (`<h1>` in pages, `<span>` in header) | **Gemini Low** | Small search-and-replace across a few files. |
| 3.4 Add skip-to-content link in `App.tsx` | **Gemini Low** | Small addition. |
| 3.5 Make role cards keyboard-accessible (`role`, `tabIndex`, `onKeyDown`) | **Sonnet** | Needs to understand Radix patterns + ARIA correctly. |
| 3.6 Add `aria-label` to `<nav>`, progress bars, status indicators | **Sonnet** | Multiple files, needs WCAG knowledge to get labels right. |
| 3.7 Associate form labels with `htmlFor`/`id` | **Gemini Low** | Mechanical — add `id` to inputs, `htmlFor` to labels. |
| 3.8 Add visible focus styles (`focus-visible` in CSS) | **Gemini Low** | 3–4 lines in `index.css`. |
| 3.9 Fix alt text on all images | **Gemini Low** | String replacements across components. |
| 3.10 Add `aria-live` regions for dynamic content | **Sonnet** | Needs understanding of screen reader announcement patterns. |
| 3.11 Remove Replit banner script from `index.html` | **Gemini Low** | Delete one line. |
| 3.12 Load Inter font from Google Fonts | **Gemini Low** | Add `<link>` tags. |

**Estimated sessions:** 2

---

### Phase 4: UX/UI Overhaul (P1–P2)
**Make the site actually work for citizens.**

| Task | Model | Why |
|---|---|---|
| 4.1 Build login/register pages with proper forms | **Claude Opus** | Full page design + form validation + API integration + error handling. Needs to look polished. |
| 4.2 Implement proper URL-based routing (replace role context) | **Sonnet** | Moderate refactor — restructure `App.tsx` routing + add route guards. |
| 4.3 Add mobile hamburger menu + navigation drawer | **Sonnet** | Component design with animation, responsive logic. |
| 4.4 Replace Unsplash images with local assets / initials avatars | **Gemini High** | Broad change across many files — large context helps. |
| 4.5 Implement working search/filter on agent dashboard | **Sonnet** | State management + API query building. |
| 4.6 Implement working pagination | **Sonnet** | URL query params + server-side slicing. |
| 4.7 Fix footer links (create real pages or remove) | **Gemini Low** | Simple routing additions. |
| 4.8 Fix copyright year to be dynamic | **Gemini Low** | One-line fix. |
| 4.9 Fix 404 page messaging | **Gemini Low** | Copy change. |
| 4.10 Add loading states, error states, empty states | **Sonnet** | Component design — skeleton loaders, error boundaries. |

**Estimated sessions:** 3–4

---

### Phase 5: Performance (P2)
**Optimize for rural HP internet conditions.**

| Task | Model | Why |
|---|---|---|
| 5.1 Remove 20+ unused npm dependencies | **Gemini Low** | Run `npm uninstall` for each unused package. |
| 5.2 Add code splitting (`React.lazy` + `Suspense`) | **Sonnet** | Moderate — needs correct dynamic import patterns. |
| 5.3 Fix CSS shadow variables (set real opacity values) | **Gemini Low** | CSS value changes in `index.css`. |
| 5.4 Add compression middleware | **Gemini Low** | 3-line addition. |
| 5.5 Remove Replit plugins from `vite.config.ts` | **Gemini Low** | Delete lines + uninstall packages. |
| 5.6 Fix Vite dev server `process.exit(1)` crash | **Gemini Low** | Remove one line. |

**Estimated sessions:** 1

---

### Phase 6: Code Quality & Testing (P2–P3)
**Production hardening.**

| Task | Model | Why |
|---|---|---|
| 6.1 Add Vitest + React Testing Library setup | **Sonnet** | Config + first few tests — needs framework knowledge. |
| 6.2 Write unit tests for auth, API routes, storage | **Gemini High** | Many tests, large context helps keep consistency. |
| 6.3 Add Playwright E2E test for login → dashboard flow | **Claude Opus** | Complex multi-step browser test — needs precise selectors and assertions. |
| 6.4 Add React StrictMode | **Gemini Low** | One-line wrap. |
| 6.5 Fix `use-mobile.tsx` SSR-safe initialization | **Gemini Low** | Small hook change. |
| 6.6 Consolidate CSS utilities into Tailwind config | **Sonnet** | Move gov colors to config, delete 90 lines of CSS. |
| 6.7 Remove `Math.random()` from employer dashboard | **Gemini Low** | Replace with stable mock values. |
| 6.8 Standardize export conventions (named exports) | **Gemini Low** | Search-and-replace across files. |

**Estimated sessions:** 2–3

---

## Summary: Model Usage Distribution

| Model | Tasks | Usage |
|---|---|---|
| **Claude Opus** | 4 tasks | Auth system, full API routes, login pages, E2E tests |
| **Claude Sonnet** | 16 tasks | Components, middleware, accessibility, search/filter, testing setup |
| **Gemini 3.1 High** | 3 tasks | Large multi-file refactors (wire dashboards to API, replace images, bulk tests) |
| **Gemini 3.1 Low** | 20 tasks | Simple fixes, deletions, one-liners, boilerplate, config changes |

## Decision Rule

> **Use Opus** when: security-critical, multi-file architecture decisions, things that must be right the first time  
> **Use Sonnet** when: moderate complexity, needs good reasoning but is a well-understood pattern  
> **Use Gemini High** when: touching many files at once, large context needed, moderate difficulty  
> **Use Gemini Low** when: the fix is obvious, mechanical, or < 10 lines of code
