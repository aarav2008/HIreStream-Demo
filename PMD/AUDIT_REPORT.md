# HP Overseas Job Portal — Full Platform Audit Report

**Audit Date:** 2026-03-25  
**Auditor Roles:** Principal Public Sector Web Auditor · Senior Security Architect · WCAG Accessibility Expert  
**Platform:** HP Overseas Job Portal — Government of Himachal Pradesh  
**Stack:** React 18 · Express 4 · TypeScript 5.6 · Vite 5 · TailwindCSS 3 · Radix UI · Drizzle ORM · Wouter

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Public UX/UI Design Audit](#2-public-uxui-design-audit)
3. [Accessibility & Compliance (WCAG 2.1 AA+)](#3-accessibility--compliance-wcag-21-aa)
4. [Security & Data Integrity Audit](#4-security--data-integrity-audit)
5. [Performance & Infrastructure Audit](#5-performance--infrastructure-audit)
6. [Code Quality Audit](#6-code-quality-audit)
7. [Priority Matrix](#7-priority-matrix)

---

## 1. Executive Summary

| Dimension | Severity | Findings |
|---|---|---|
| UX/UI Design | 🔴 Critical | 14 issues |
| Accessibility (WCAG) | 🔴 Critical | 18 issues |
| Security | 🔴 Critical | 16 issues |
| Performance | 🟠 High | 10 issues |
| Code Quality | 🟠 High | 12 issues |

**Overall Verdict:** This platform is **not production-ready** for public deployment. It has zero authentication, no real API routes, hardcoded mock data, no CSRF protection, no rate limiting, and systemic accessibility failures. Every single dashboard is a static mockup with no persistence. Critical government-grade requirements (data protection, audit logging, session management) are entirely absent.

---

## 2. Public UX/UI Design Audit

### 2.1 🔴 CRITICAL — No Authentication System Exists

**File:** `client/src/hooks/use-role.tsx`

**Problem:** Role selection is done via a client-side React context state (`useState<Role>("landing")`). Any user can switch to the `admin` role from the header dropdown. There is no login page, no credential verification, and no session management. A citizen can access the admin dashboard containing system health data, pending approvals, and analytics by simply selecting "Admin" from the role selector.

**Solution:**
```tsx
// 1. Create proper login/register pages
// 2. Implement server-side authentication with passport.js (already a dependency)
// 3. Protect routes with middleware

// server/routes.ts — add authentication endpoints
app.post('/api/auth/login', passport.authenticate('local'), (req, res) => {
  res.json({ user: req.user });
});

app.post('/api/auth/register', async (req, res) => {
  const user = await storage.createUser(req.body);
  res.status(201).json(user);
});

// 4. Replace client-side role context with server-derived role
// 5. Add route guards on both client and server
```

---

### 2.2 🔴 CRITICAL — Role Selector Exposed in Production Header

**File:** `client/src/components/layout/header.tsx` (Lines 31–44)

**Problem:** A `<Select>` dropdown in the navigation header allows any visitor to switch between Candidate, Agent, Employer, and Admin roles. This is a development/demo tool that must never appear in a production government website.

**Solution:** Remove the role selector entirely. Replace with proper authentication-based navigation that renders menu items based on the server-verified user role.

---

### 2.3 🟠 HIGH — No Mobile Navigation (Hamburger Menu)

**File:** `client/src/components/layout/header.tsx` (Line 31)

**Problem:** The role selector and navigation controls are hidden on mobile (`hidden md:flex`). On mobile devices, the only visible element is the logo and a logout button. There is no hamburger menu, no mobile navigation drawer, and no way for mobile users to navigate the site.

**Solution:**
```tsx
// Add a mobile menu toggle button and slide-out navigation drawer
const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

// Render a hamburger icon visible on mobile:
<button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
  aria-label="Open navigation menu" aria-expanded={mobileMenuOpen}>
  <Menu className="h-6 w-6" />
</button>

// Add a slide-out drawer or collapsible menu for mobile
```

---

### 2.4 🟠 HIGH — Unsplash Images Used as Official Government Assets

**Files:** `header.tsx` (Line 20), `landing.tsx` (Line 63), `candidate-dashboard.tsx` (Line 74), `agent-dashboard.tsx` (Line 57), `employer-dashboard.tsx` (Line 91)

**Problem:** The government logo in the header is a random Unsplash mountain photo. Profile images, company logos, and hero backgrounds are all hotlinked from `images.unsplash.com`. This is:
- A reliability risk (Unsplash could block, rate-limit, or remove images)
- A branding failure (no official HP government emblem)
- A potential licensing issue for a government platform

**Solution:**
1. Replace the header logo with the official Himachal Pradesh government emblem (hosted locally as `/assets/hp-emblem.svg`)
2. Use avatar placeholder components (initials-based) instead of stock photos for user profiles
3. Host hero images locally in `/public/images/`
4. Never hotlink external images in production

---

### 2.5 🟠 HIGH — Non-Functional Buttons Throughout All Dashboards

**Problem:** Every single button across all four dashboards is a non-functional dummy. "Apply Now", "Edit Profile", "Post Job", "View All", "Download Resume", "Export Report", "Complete Profile", "View Applications" — none of these trigger any action. There are no `onClick` handlers (or they call `setRole()` which is meaningless), no form submissions, no API calls.

**Solution:** For each button, implement the corresponding functionality:
- "Apply Now" → POST to `/api/applications`
- "Edit Profile" → Navigate to profile edit form
- "Post Job" → Navigate to job creation form
- "Export Report" → GET `/api/admin/reports/export`
- All "View All" links → Implement proper navigation

---

### 2.6 🟠 HIGH — Footer Links Are All Dead (`href="#"`)

**File:** `client/src/components/layout/footer.tsx` (Lines 15–36)

**Problem:** Every footer link uses `href="#"`, which scrolls to the top of the page and provides no navigation. For a government site, links like "Privacy Policy", "Terms of Service", "Help Center", and "Contact Us" are legally required to point to real content.

**Solution:** Create actual pages for each linked section and use proper `href` or router links.

---

### 2.7 🟡 MEDIUM — Landing Page Statistics Are Hardcoded Lies

**File:** `client/src/pages/landing.tsx` (Lines 8–13)

**Problem:** The landing page proudly displays "15,000+ Registered Candidates", "2,500+ Jobs Posted", "850+ Successful Placements", and "95% Match Accuracy". These are hardcoded strings with no backing data. Displaying fabricated statistics on a government website is a credibility and legal risk.

**Solution:** Fetch real statistics from a `/api/stats/public` endpoint, or remove the statistics section until real data is available.

---

### 2.8 🟡 MEDIUM — Copyright Year Is Outdated

**File:** `client/src/components/layout/footer.tsx` (Line 41)

**Problem:** Footer shows `© 2024` but the current year is 2026.

**Solution:** Use dynamic year generation:
```tsx
<p>&copy; {new Date().getFullYear()} Government of Himachal Pradesh...</p>
```

---

### 2.9 🟡 MEDIUM — Candidate Dashboard Uses Same Unsplash Photo for All Candidates

**File:** `client/src/components/agent/candidate-card.tsx` (Line 23)

**Problem:** Every candidate card renders the same hardcoded Unsplash image regardless of which candidate it represents. This is confusing and misleading.

**Solution:** Use an initials-based avatar component or pull avatar URLs from candidate profile data.

---

### 2.10 🟡 MEDIUM — Application Status Shows Hardcoded Dates

**File:** `client/src/components/candidate/application-status.tsx` (Line 43)

**Problem:** The interview date is hardcoded to "March 15, 2024" regardless of the actual application data.

**Solution:** Derive status messages from actual `application.appliedAt` and related date fields.

---

### 2.11 🟡 MEDIUM — Pagination Is Non-Functional

**File:** `client/src/pages/agent-dashboard.tsx` (Lines 221–229)

**Problem:** The pagination buttons ("Previous", "1", "2", "3", "Next") are static buttons with no pagination logic.

**Solution:** Implement actual pagination with URL query parameters and server-side data slicing.

---

### 2.12 🟡 MEDIUM — No Error States, Empty States, or Loading States

**Problem:** No dashboard handles error conditions, loading spinners, or empty data scenarios. If the API returns no jobs, no candidates, or errors, the user sees either a blank screen or a crash.

**Solution:** Add proper loading skeletons, error boundary components, and empty state designs.

---

### 2.13 🟡 MEDIUM — No Search or Filter Functionality Works

**File:** `client/src/pages/agent-dashboard.tsx` (Lines 155–200)

**Problem:** The "AI-Powered Candidate Search" interface has input fields and selects, but no search logic. The "Search Candidates" button does nothing. Displayed results are always the same `mockCandidates.slice(0, 3)`.

**Solution:** Wire search inputs to query state and implement server-side search with `/api/candidates/search?skills=...&experience=...&country=...`.

---

### 2.14 🟡 MEDIUM — No 404 Page Content Is User-Friendly

**File:** `client/src/pages/not-found.tsx` (Line 15)

**Problem:** The 404 page says "Did you forget to add the page to the router?" — a developer message, not a citizen-facing error. Government users will be confused.

**Solution:**
```tsx
<p>The page you are looking for does not exist. Please return to the
<a href="/">home page</a> or contact support at support@hp.gov.in.</p>
```

---

## 3. Accessibility & Compliance (WCAG 2.1 AA+)

### 3.1 🔴 CRITICAL — Missing `<title>` and Meta Description

**File:** `client/index.html`

**Problem:** The HTML document has no `<title>` tag and no `<meta name="description">`. Screen readers announce the page as untitled. Search engines cannot index the site properly. This violates WCAG 2.4.2 (Page Titled).

**Solution:**
```html
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1" />
  <title>HP Overseas Job Portal — Government of Himachal Pradesh</title>
  <meta name="description" content="Official government platform connecting Himachali talent with overseas employment opportunities through AI-powered job matching." />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
</head>
```

---

### 3.2 🔴 CRITICAL — Heading Hierarchy Violation (`<h1>` Misuse)

**Files:** `header.tsx` (Line 25), `landing.tsx` (Line 70)

**Problem:** The site never uses a proper `<h1>`. The header uses `<h1>` for the site name, and the hero section uses `<h2>` for the page title. Meanwhile, each dashboard starts with `<h2>`. This means some pages have no `<h1>` at all (WCAG 1.3.1 — Info and Relationships).

The hero section title "Gateway to Global Opportunities" should be `<h1>`, not `<h2>`. The header site name should be a styled `<span>` or `<p>`, not `<h1>`.

**Solution:**
```tsx
// header.tsx — change <h1> to <span>
<span className="text-xl font-semibold text-gov-dark-blue">HP Overseas Job Portal</span>

// landing.tsx — change <h2> to <h1>
<h1 className="text-4xl md:text-6xl font-bold mb-6">Gateway to Global Opportunities</h1>
```

---

### 3.3 🔴 CRITICAL — Interactive `<div>` Elements Without Keyboard Support

**File:** `client/src/pages/landing.tsx` (Lines 127–152)

**Problem:** The role selection cards are clickable `<div>` elements with `onClick` handlers. They are:
- Not focusable via keyboard (no `tabIndex`)
- Not announced as interactive by screen readers (no `role="button"`)
- Not activated by `Enter`/`Space` keys (no `onKeyDown`)

This violates WCAG 2.1.1 (Keyboard) and 4.1.2 (Name, Role, Value).

**Solution:**
```tsx
<div
  role="button"
  tabIndex={0}
  onClick={() => setRole(roleFeature.role)}
  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setRole(roleFeature.role); }}
  aria-label={`Open ${roleFeature.title} portal: ${roleFeature.description}`}
  className="... focus:outline-2 focus:outline-offset-2 focus:outline-gov-blue"
>
```

---

### 3.4 🔴 CRITICAL — No Skip-to-Content Link

**Problem:** There is no "Skip to main content" link at the top of the page. Keyboard users must tab through all header elements before reaching the main content area. This violates WCAG 2.4.1 (Bypass Blocks).

**Solution:**
```tsx
// App.tsx — add as first child of the body
<a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50
  focus:px-4 focus:py-2 focus:bg-gov-blue focus:text-white">
  Skip to main content
</a>
<main id="main-content" ...>
```

---

### 3.5 🔴 CRITICAL — No `lang` Attribute and Missing Multilingual Support

**File:** `client/index.html` (Line 2)

**Problem:** While `lang="en"` is set, a Himachal Pradesh government website must support Hindi at minimum. There is no language switcher, no `lang` attribute toggling, and no Hindi translations. Government mandates typically require bilingual (Hindi/English) support per the Official Languages Act.

**Solution:**
1. Implement i18n with `react-i18next` or similar
2. Add Hindi translations for all UI strings
3. Add a language toggle in the header
4. Use `lang` attribute on text blocks in different languages

---

### 3.6 🔴 CRITICAL — Images Missing Meaningful Alt Text

**Files:** Multiple across the codebase

**Problem:**
- `candidate-card.tsx` Line 24: `alt="Candidate"` — vague, non-descriptive
- `employer-dashboard.tsx` Line 226: `alt="Applicant"` — vague
- `agent-dashboard.tsx` Line 58: `alt="Agency Logo"` — acceptable but should include agency name
- `header.tsx` Line 21: `alt="HP Government Logo"` — acceptable if it were the actual logo

**Solution:** Use descriptive alt text: `alt={candidate.fullName + " profile photo"}` or `alt={employer.companyName + " logo"}`.

---

### 3.7 🟠 HIGH — No Focus Management on Role/View Changes

**Problem:** When a user selects a role (e.g., clicks "Find Jobs Abroad"), the page content changes entirely but focus remains on the button that was clicked or is lost entirely. Screen reader users have no indication that the page content has changed.

**Solution:**
```tsx
// After role change, move focus to the new page heading
useEffect(() => {
  const heading = document.querySelector('[data-testid="main-content"] h2');
  if (heading instanceof HTMLElement) heading.focus();
}, [role]);
```

---

### 3.8 🟠 HIGH — No `aria-live` Regions for Dynamic Content

**Problem:** When search results update, application statuses change, or activity feeds refresh, there are no `aria-live` regions to announce these changes to screen reader users.

**Solution:**
```tsx
<div aria-live="polite" aria-atomic="true" className="sr-only">
  {searchResults.length} candidates found matching your criteria
</div>
```

---

### 3.9 🟠 HIGH — Color-Only Status Indicators

**Files:** `application-status.tsx`, `agent-dashboard.tsx` (Line 294), `admin-dashboard.tsx` (Line 230)

**Problem:** Status indicators use only color to convey meaning (green = interview, amber = review, blue = submitted). The activity feed uses colored dots (`w-2 h-2 bg-gov-green rounded-full`) without any text label. This violates WCAG 1.4.1 (Use of Color).

**Solution:** Always pair color indicators with text labels or icons. The activity dots should include a text alternative:
```tsx
<div className={`w-2 h-2 ${activity.color} rounded-full`}
  role="img" aria-label={activity.type}></div>
```

---

### 3.10 🟠 HIGH — No Visible Focus Indicators

**Problem:** The default TailwindCSS reset removes browser focus outlines, and no custom focus styles are defined in `index.css`. Keyboard users cannot see which element has focus.

**Solution:** Add global focus styles:
```css
@layer base {
  *:focus-visible {
    outline: 3px solid var(--gov-blue);
    outline-offset: 2px;
  }
}
```

---

### 3.11 🟠 HIGH — `maximum-scale=1` Blocks User Zooming

**File:** `client/index.html` (Line 5)

**Problem:** The viewport meta tag includes `maximum-scale=1`, which prevents users from zooming in on mobile devices. This violates WCAG 1.4.4 (Resize Text) and is harmful to low-vision users.

**Solution:**
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```
Remove `maximum-scale=1`.

---

### 3.12 🟠 HIGH — Form Labels Not Properly Associated

**File:** `client/src/pages/agent-dashboard.tsx` (Lines 156–191)

**Problem:** The search form uses `<label>` elements, but they are not associated with their inputs via `htmlFor` + `id`. Screen readers cannot connect the labels to the form controls.

**Solution:**
```tsx
<label htmlFor="job-skills-input" className="...">Job Title/Skills</label>
<Input id="job-skills-input" placeholder="e.g. Software Engineer, React" />
```

---

### 3.13 🟠 HIGH — Progress Bars Lack Accessible Names

**Files:** `candidate-dashboard.tsx` (Line 207), `admin-dashboard.tsx` (Lines 179–188), `employer-dashboard.tsx` (Lines 337–345)

**Problem:** Progress bars have no `aria-label`, `aria-valuenow`, `aria-valuemin`, or `aria-valuemax` attributes. Screen readers cannot convey the progress value.

**Solution:**
```tsx
<Progress value={85} className="h-2"
  aria-label="Profile completion progress"
  aria-valuenow={85} aria-valuemin={0} aria-valuemax={100} />
```

---

### 3.14 🟡 MEDIUM — Contrast Ratio Issues

**Problem:** Several text/background combinations may fail WCAG AA contrast minimums:
- `text-gray-400` on `bg-gray-900` footer (ratio ≈ 3.7:1, fails 4.5:1 for normal text)
- `text-gray-500` on `bg-white` for timestamps (ratio ≈ 4.6:1, borderline)
- `bg-gov-amber` (`hsl(38, 100%, 48.4%)`) with white text — amber/yellow backgrounds with white text typically fail contrast

**Solution:** Use darker text colors (`text-gray-300` for footer) and darker badge backgrounds or dark text for amber indicators.

---

### 3.15 🟡 MEDIUM — Missing `<nav>` Landmark Labels

**File:** `client/src/components/layout/header.tsx` (Line 10)

**Problem:** The header uses `<nav>` but without an `aria-label`. If the page has multiple `<nav>` elements (header + footer), screen reader users cannot distinguish between them.

**Solution:**
```tsx
<nav aria-label="Main navigation" className="...">
```

---

### 3.16 🟡 MEDIUM — Tables Used for Statistics Are Actually `<div>` Grids

**Problem:** Statistical data (candidate distribution, hiring pipeline, AI metrics) is presented in CSS grid layouts. For screen readers, this data has no tabular structure. If the data is inherently tabular, use `<table>` with proper `<th>` and `<caption>`.

---

### 3.17 🟡 MEDIUM — Replit Dev Banner Script Loaded

**File:** `client/index.html` (Line 11)

**Problem:** A Replit development banner script (`https://replit.com/public/js/replit-dev-banner.js`) is loaded in the HTML. This is a platform-specific development artifact that should never ship to production. It can inject unexpected UI elements.

**Solution:** Remove the script tag entirely for production builds, or guard it behind an environment check.

---

### 3.18 🟡 MEDIUM — `Inter` Font Not Actually Loaded

**File:** `client/src/index.css` (Line 38)

**Problem:** `--font-sans: 'Inter', sans-serif;` is defined, but there is no `<link>` or `@import` to load the Inter font from Google Fonts or a local source. The browser falls back to the system sans-serif, making the design inconsistent across platforms.

**Solution:**
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
```

---

## 4. Security & Data Integrity Audit

### 4.1 🔴 CRITICAL — Zero Authentication / Authorization

**Files:** `server/routes.ts`, `hooks/use-role.tsx`

**Problem:** The server has no API routes at all. The `registerRoutes()` function returns an HTTP server with zero endpoints. Authentication dependencies (passport, passport-local, express-session) are installed but entirely unused. Role-based access is handled purely client-side via React context, meaning any user can access any dashboard by modifying state.

**Solution:**
```typescript
// server/routes.ts — implement proper auth routes
import session from 'express-session';
import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';

// 1. Configure session middleware with secure settings
app.use(session({
  secret: process.env.SESSION_SECRET!,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: true, httpOnly: true, sameSite: 'strict', maxAge: 3600000 }
}));

// 2. Configure passport local strategy with password hashing (bcrypt)
// 3. Add auth middleware to all /api routes
// 4. Add role-based middleware (requireRole('admin'))
```

---

### 4.2 🔴 CRITICAL — No CSRF Protection

**Problem:** Express is configured with `express.json()` and `express.urlencoded()` but has no CSRF token generation or validation. Any malicious page that a logged-in user visits could submit forms or API requests on their behalf.

**Solution:**
```bash
npm install csurf
```
```typescript
import csrf from 'csurf';
app.use(csrf({ cookie: { httpOnly: true, secure: true, sameSite: 'strict' } }));
```

---

### 4.3 🔴 CRITICAL — No Rate Limiting

**File:** `server/index.ts`

**Problem:** There is no rate limiting on any endpoint. A government site will face brute-force attacks on login endpoints, DDoS attempts, and scraping. Without rate limiting, the server is vulnerable to resource exhaustion.

**Solution:**
```bash
npm install express-rate-limit
```
```typescript
import rateLimit from 'express-rate-limit';

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', apiLimiter);

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 5 });
app.use('/api/auth/login', authLimiter);
```

---

### 4.4 🔴 CRITICAL — No Security Headers (Helmet)

**File:** `server/index.ts`

**Problem:** No security headers are set. Missing: Content-Security-Policy, X-Content-Type-Options, X-Frame-Options, Strict-Transport-Security, Referrer-Policy. This leaves the site vulnerable to XSS injection, clickjacking, MIME sniffing, and downgrade attacks.

**Solution:**
```bash
npm install helmet
```
```typescript
import helmet from 'helmet';
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "fonts.googleapis.com"],
      imgSrc: ["'self'", "data:", "blob:"],
      fontSrc: ["'self'", "fonts.gstatic.com"],
      connectSrc: ["'self'"],
      frameSrc: ["'none'"],
    },
  },
  hsts: { maxAge: 31536000, includeSubDomains: true, preload: true },
}));
```

---

### 4.5 🔴 CRITICAL — Passwords Stored in Plaintext

**File:** `shared/schema.ts` (Line 9)

**Problem:** The `users` table stores `password: text("password").notNull()` with no indication of hashing. The `storage.ts` implementation creates users with `...insertUser` directly, meaning passwords would be stored as plaintext.

**Solution:**
```typescript
import bcrypt from 'bcrypt';

async createUser(insertUser: InsertUser): Promise<User> {
  const hashedPassword = await bcrypt.hash(insertUser.password, 12);
  const user: User = { ...insertUser, id: randomUUID(), password: hashedPassword };
  this.users.set(user.id, user);
  return user;
}
```

---

### 4.6 🔴 CRITICAL — In-Memory Storage Only (Data Loss on Restart)

**File:** `server/storage.ts`

**Problem:** The entire data layer uses `MemStorage` — a JavaScript `Map<string, User>` in server memory. All data is lost when the process restarts. This is unacceptable for a government platform handling citizen data.

**Solution:** Connect to the PostgreSQL database using Drizzle ORM (the dependencies are already installed):
```typescript
import { drizzle } from 'drizzle-orm/neon-serverless';
import { Pool } from '@neondatabase/serverless';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool);
```

---

### 4.7 🔴 CRITICAL — Server Binds to `0.0.0.0` Without TLS

**File:** `server/index.ts` (Lines 64–66)

**Problem:** The server binds to `0.0.0.0` (all interfaces) on port 5000 without TLS/HTTPS. Citizen data (passwords, personal information, application details) would be transmitted in plaintext.

**Solution:** For production, deploy behind a reverse proxy (Nginx/Caddy) with TLS termination. Add `Strict-Transport-Security` header via Helmet.

---

### 4.8 🔴 CRITICAL — Error Handler Re-throws Caught Errors

**File:** `server/index.ts` (Lines 42–48)

**Problem:** The error handler responds with the error message, then `throw err`. This will crash the Node.js process on every unhandled error because the error is thrown after the response is sent (outside any catch block in the IIFE).

**Solution:**
```typescript
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  const status = err.status || err.statusCode || 500;
  const message = process.env.NODE_ENV === 'production'
    ? 'Internal Server Error'
    : err.message || 'Internal Server Error';
  console.error(`[ERROR] ${err.stack || err.message}`);
  res.status(status).json({ message });
  // DO NOT re-throw — log to monitoring service instead
});
```

---

### 4.9 🟠 HIGH — Response Body Logged to Console

**File:** `server/index.ts` (Lines 14–26)

**Problem:** The logging middleware monkey-patches `res.json` to capture and log the full JSON response body. For API routes returning citizen PII (names, emails, phone numbers, resume URLs), this dumps sensitive data to server logs.

**Solution:** Log only status codes, methods, paths, and durations. Never log response bodies containing PII. If needed for debugging, implement structured logging with PII redaction.

---

### 4.10 🟠 HIGH — No Input Validation on Server

**File:** `server/routes.ts`

**Problem:** While Zod schemas exist in `shared/schema.ts`, there are no API routes that use them. When routes are eventually created, they must validate all input using the Zod schemas.

**Solution:**
```typescript
import { insertUserSchema } from '@shared/schema';

app.post('/api/users', async (req, res) => {
  const result = insertUserSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ errors: result.error.flatten() });
  }
  const user = await storage.createUser(result.data);
  res.status(201).json(user);
});
```

---

### 4.11 🟠 HIGH — Client-Side `apiRequest` Lacks Error Handling for Network Failures

**File:** `client/src/lib/queryClient.ts`

**Problem:** The `fetch` call in `apiRequest` does not handle network errors (e.g., `TypeError: Failed to fetch`). If the server is down, the user gets an unhandled promise rejection.

**Solution:** Wrap in try/catch with user-friendly error messaging.

---

### 4.12 🟠 HIGH — No Content-Security-Policy Prevents XSS via Unsplash

**Problem:** Multiple external URLs are loaded via `<img src>` and `style={{ backgroundImage }}`. Without a CSP, an attacker who controls any of these URLs could inject malicious content.

**Solution:** Define a strict CSP (see 4.4) and host all images locally.

---

### 4.13 🟠 HIGH — No Audit Trail / Logging System

**Problem:** A government platform handling citizen employment data requires an audit trail of all administrative actions (agent verification, data exports, role changes). No such system exists.

**Solution:** Create an `audit_logs` table and middleware to log all state-changing API requests.

---

### 4.14 🟡 MEDIUM — `staleTime: Infinity` Disables Data Freshness

**File:** `client/src/lib/queryClient.ts` (Line 50)

**Problem:** React Query is configured with `staleTime: Infinity`, meaning cached data is never refetched. If an admin updates job data, other users will never see the update until they do a hard refresh.

**Solution:** Set reasonable stale times per query (e.g., 30 seconds for job listings, 5 minutes for static data).

---

### 4.15 🟡 MEDIUM — No Cookie Security Configuration

**Problem:** Express session is installed but not configured. When sessions are eventually implemented, cookies must be `Secure`, `HttpOnly`, `SameSite=Strict`, and have appropriate `maxAge`.

---

### 4.16 🟡 MEDIUM — Database Schema Lacks Constraints

**File:** `shared/schema.ts`

**Problem:**
- No `CHECK` constraints on `experience` (could be negative)
- `matchScore` has no bounds (WCAG scores could be > 100 or negative)
- `status` fields use unvalidated `text` instead of `enum`/`CHECK`
- No `ON DELETE CASCADE` or `ON DELETE SET NULL` on foreign keys
- `rating` in `recruitmentAgents` is stored as integer (e.g., 48), but displayed as 4.8 — inconsistent

**Solution:** Add CHECK constraints, use pg enums for status fields, and add referential integrity rules.

---

## 5. Performance & Infrastructure Audit

### 5.1 🟠 HIGH — 30+ Unused Radix UI Dependencies

**File:** `package.json`

**Problem:** The project imports 25+ Radix UI packages (accordion, alert-dialog, aspect-ratio, collapsible, context-menu, hover-card, menubar, etc.) but uses only ~5 of them (dialog, select, tooltip, toast, progress). This adds hundreds of KB to `node_modules` and increases install time.

**Solution:** Remove unused dependencies:
```bash
npm uninstall @radix-ui/react-accordion @radix-ui/react-alert-dialog \
  @radix-ui/react-aspect-ratio @radix-ui/react-collapsible \
  @radix-ui/react-context-menu @radix-ui/react-hover-card \
  @radix-ui/react-menubar @radix-ui/react-navigation-menu \
  @radix-ui/react-popover @radix-ui/react-radio-group \
  @radix-ui/react-scroll-area @radix-ui/react-separator \
  @radix-ui/react-slider @radix-ui/react-switch \
  @radix-ui/react-toggle @radix-ui/react-toggle-group \
  cmdk embla-carousel-react input-otp react-day-picker \
  react-resizable-panels vaul
```

---

### 5.2 🟠 HIGH — External Image Hotlinking Creates Performance Bottleneck

**Problem:** Every page load triggers HTTP requests to `images.unsplash.com` for profile photos, logos, and backgrounds. These requests:
- Block rendering (especially the hero background)
- Add DNS resolution + TLS handshake + download time for each image
- Are subject to Unsplash rate limits and availability
- Cannot be cached by your CDN

**Solution:** Host all images locally. Use `<img loading="lazy">` for below-fold images.

---

### 5.3 🟠 HIGH — No Code Splitting

**Problem:** All four dashboard pages are imported eagerly in `App.tsx` (Lines 11–14). Every user downloads the code for all dashboards regardless of which role they have.

**Solution:**
```tsx
const CandidateDashboard = lazy(() => import('@/pages/candidate-dashboard'));
const AgentDashboard = lazy(() => import('@/pages/agent-dashboard'));
const EmployerDashboard = lazy(() => import('@/pages/employer-dashboard'));
const AdminDashboard = lazy(() => import('@/pages/admin-dashboard'));

// Wrap in <Suspense fallback={<LoadingSpinner />}>
```

---

### 5.4 🟠 HIGH — Vite Dev Server Exits on Build Error

**File:** `server/vite.ts` (Lines 33–36)

**Problem:** The custom Vite logger calls `process.exit(1)` on any error. In a development server, a CSS syntax error or a TypeScript type issue would bring down the entire server process.

**Solution:** Log the error and let the HMR system handle recovery gracefully. Remove `process.exit(1)`.

---

### 5.5 🟡 MEDIUM — CSS Shadow Variables Are All Transparent

**File:** `client/src/index.css` (Lines 42–49)

**Problem:** All shadow CSS custom properties use `0.00` opacity: `hsl(202..., 0.00)`. This means all `shadow-sm`, `shadow-md`, `shadow-lg`, etc., are effectively invisible. The design relies on TailwindCSS utility classes like `shadow-sm` which reference these variables, resulting in elements with shadow classes but no visible shadow.

**Solution:** Set proper opacity values:
```css
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
```

---

### 5.6 🟡 MEDIUM — `nanoid` Cache Busting Prevents Browser Caching in Dev

**File:** `server/vite.ts` (Line 59)

**Problem:** Every page load in dev mode appends a random nonce to `main.tsx?v=${nanoid()}`, forcing a complete re-download. While this is dev-only, it slows hot reload unnecessarily.

---

### 5.7 🟡 MEDIUM — No Compression Middleware

**File:** `server/index.ts`

**Problem:** No gzip/brotli compression middleware is configured. API responses and static assets are served uncompressed.

**Solution:**
```bash
npm install compression
```
```typescript
import compression from 'compression';
app.use(compression());
```

---

### 5.8 🟡 MEDIUM — No Service Worker or PWA Support

**Problem:** For citizens in rural Himachal Pradesh with intermittent internet, the platform offers no offline capabilities, no service worker, and no PWA manifest. A government employment portal should function as a PWA for rural accessibility.

---

### 5.9 🟡 MEDIUM — Build Output Path Mismatch

**File:** `vite.config.ts` (Line 28) vs `server/vite.ts` (Line 71)

**Problem:** Vite builds to `dist/public` but the static server looks for `path.resolve(import.meta.dirname, "public")` — which resolves to `dist/public` only when `index.ts` is built to `dist/`. This tight coupling could break if the build configuration changes.

---

### 5.10 🟡 MEDIUM — No CDN or Static Asset Optimization

**Problem:** No asset fingerprinting beyond Vite's defaults. No CDN configuration. No `Cache-Control` headers on static assets.

---

## 6. Code Quality Audit

### 6.1 🟠 HIGH — Entire App Runs on a Single Route

**File:** `client/src/App.tsx` (Lines 46–52)

**Problem:** The Router uses a single route (`/`) that renders `AppContent`, which uses the role context to switch between dashboards. This means:
- No URL-based routing (users cannot bookmark `/dashboard/candidate`)
- No browser history for navigation
- No deep linking capability
- The 404 route (`<Route component={NotFound}>`) is unreachable since `"/"` captures everything

**Solution:**
```tsx
<Switch>
  <Route path="/" component={LandingPage} />
  <Route path="/candidate" component={CandidateDashboard} />
  <Route path="/agent" component={AgentDashboard} />
  <Route path="/employer" component={EmployerDashboard} />
  <Route path="/admin" component={AdminDashboard} />
  <Route component={NotFound} />
</Switch>
```

---

### 6.2 🟠 HIGH — `mock-data.ts` Used as Production Data Source

**File:** `client/src/lib/mock-data.ts` (303 lines)

**Problem:** All four dashboards import and render hardcoded mock data. There are no API calls, no server-side data fetching, and no data mutations. This is a prototype disguised as an application.

**Solution:** Create actual API endpoints in `server/routes.ts`, connect to the PostgreSQL database via Drizzle, and fetch data using React Query hooks.

---

### 6.3 🟠 HIGH — Type Safety Violations (`as any` Casting)

**Files:** `header.tsx` (Line 33), `landing.tsx` (Line 130)

**Problem:** Role values are cast with `as any` to bypass TypeScript's type system:
```tsx
setRole(value as any)
setRole(roleFeature.role as any)
```

**Solution:** Use the `Role` type properly:
```tsx
import { type Role } from "@/hooks/use-role";
setRole(value as Role) // only if value is validated
```

---

### 6.4 🟠 HIGH — Duplicate Utility Classes in CSS

**File:** `client/src/index.css` (Lines 119–209)

**Problem:** 90+ lines of hand-written utility classes (`.gov-blue`, `.bg-gov-blue`, `.text-gov-blue`, `.hover\:bg-gov-blue:hover`, `.border-gov-blue`) duplicate what TailwindCSS can generate via the config. These utilities bypass TailwindCSS's purge process and add dead CSS to the bundle.

**Solution:** Add government colors to `tailwind.config.ts`:
```typescript
colors: {
  gov: {
    blue: 'var(--gov-blue)',
    'dark-blue': 'var(--gov-dark-blue)',
    orange: 'var(--gov-orange)',
    green: 'var(--gov-green)',
    amber: 'var(--gov-amber)',
    red: 'var(--gov-red)',
  }
}
```
Then use standard Tailwind classes: `text-gov-blue`, `bg-gov-blue`, `hover:bg-gov-blue`, etc.

---

### 6.5 🟠 HIGH — `employer-dashboard.tsx` Uses `Math.random()` for Counts

**File:** `client/src/pages/employer-dashboard.tsx` (Lines 31–33)

**Problem:** Application/shortlisted/interviewed counts use `Math.random()` per render, causing values to change on every re-render. This creates flickering UI and misleading data.

**Solution:** Either compute stable values from mock data or seed the random values during initialization.

---

### 6.6 🟡 MEDIUM — Inconsistent Component Organization

**Problem:** Some components use default exports (`export default function CandidateDashboard`) while domain components use named exports (`export function Header`). The project should follow a single convention.

**Solution:** Use named exports consistently across all components.

---

### 6.7 🟡 MEDIUM — Missing React StrictMode

**File:** `client/src/main.tsx`

**Problem:** The app is rendered without `<React.StrictMode>`, which helps detect side effects, deprecated APIs, and potential issues.

**Solution:**
```tsx
createRoot(document.getElementById("root")!).render(
  <React.StrictMode><App /></React.StrictMode>
);
```

---

### 6.8 🟡 MEDIUM — No Test Infrastructure

**Problem:** Zero tests exist. No test runner (Jest, Vitest), no component tests (React Testing Library), no E2E tests (Playwright, Cypress). For a government platform, automated testing is mandatory for compliance.

**Solution:** Add Vitest + React Testing Library + Playwright:
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
npm install -D @playwright/test
```

---

### 6.9 🟡 MEDIUM — Replit-Specific Configuration in Production Code

**Files:** `vite.config.ts` (Lines 4, 9–17), `client/index.html` (Line 11), `.replit`

**Problem:** Replit-specific plugins (`@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`) and scripts are embedded in the production configuration. These add unnecessary dependencies and external script injection.

**Solution:** Remove Replit plugins and scripts. Use standard Vite error overlay.

---

### 6.10 🟡 MEDIUM — `use-mobile.tsx` Returns `false` on First Render

**File:** `client/src/hooks/use-mobile.tsx` (Lines 6, 18)

**Problem:** `isMobile` is initialized as `undefined` and the return is `!!isMobile` which returns `false` before the `useEffect` runs. This causes a flash where mobile layouts briefly render as desktop.

**Solution:**
```tsx
const [isMobile, setIsMobile] = useState(() => 
  typeof window !== 'undefined' ? window.innerWidth < MOBILE_BREAKPOINT : false
);
```

---

### 6.11 🟡 MEDIUM — `drizzle.config.ts` Present but Database Not Connected

**Problem:** Drizzle ORM configuration and schemas exist, but the application uses in-memory storage. The database tooling is dead code.

---

### 6.12 🟡 MEDIUM — No Environment Variable Validation

**Problem:** The server reads `process.env.PORT` with a fallback, but there's no `.env.example`, no runtime validation of required environment variables (DATABASE_URL, SESSION_SECRET), and no dotenv loading.

**Solution:** Add `dotenv` and Zod-based env validation:
```typescript
import { z } from 'zod';
const envSchema = z.object({
  PORT: z.string().default('5000'),
  DATABASE_URL: z.string().url(),
  SESSION_SECRET: z.string().min(32),
});
const env = envSchema.parse(process.env);
```

---

## 7. Priority Matrix

| Priority | Issue | Category | Impact |
|---|---|---|---|
| P0 | No authentication system | Security | Anyone can access admin panel |
| P0 | No CSRF protection | Security | Form submission hijacking |
| P0 | No security headers | Security | XSS, clickjacking, MIME sniffing |
| P0 | Plaintext passwords | Security | Complete credential compromise |
| P0 | In-memory storage only | Security | Total data loss on restart |
| P0 | Missing `<title>` | Accessibility | WCAG 2.4.2 failure |
| P0 | Non-keyboard-accessible cards | Accessibility | WCAG 2.1.1 failure |
| P0 | No skip-to-content link | Accessibility | WCAG 2.4.1 failure |
| P0 | `maximum-scale=1` | Accessibility | WCAG 1.4.4 failure |
| P1 | No mobile navigation | UX | Mobile users cannot navigate |
| P1 | All buttons non-functional | UX | Zero actual functionality |
| P1 | No rate limiting | Security | DDoS / brute force vulnerability |
| P1 | Error handler crashes process | Performance | Server instability |
| P1 | No focus management | Accessibility | Screen reader user confusion |
| P1 | No form label association | Accessibility | WCAG 1.3.1 failure |
| P1 | Heading hierarchy wrong | Accessibility | WCAG 1.3.1 failure |
| P1 | Mock data in production | Code Quality | No real data persistence |
| P1 | Single-route architecture | Code Quality | No deep linking / bookmarking |
| P2 | Unused Radix dependencies | Performance | Bundle bloat |
| P2 | External image hotlinking | Performance/Reliability | SPOF + latency |
| P2 | No code splitting | Performance | Unnecessary JS download |
| P2 | Dead footer links | UX | Legal/compliance risk |
| P2 | Hardcoded statistics | UX | Credibility risk |
| P2 | No tests | Code Quality | Regression risk |
| P2 | No Hindi/multilingual support | Accessibility | Legal mandate violation |
| P3 | Outdated copyright year | UX | Minor credibility issue |
| P3 | Transparent CSS shadows | Performance | Visual inconsistency |
| P3 | Missing StrictMode | Code Quality | Missed development warnings |
| P3 | Replit artifacts in production | Code Quality | Unnecessary dependencies |

---

**End of Audit Report**

*This report was generated from a comprehensive static code analysis of the HP Overseas Job Portal source code. All findings are based on direct examination of the codebase and measured against WCAG 2.1 AA+ guidelines, OWASP Top 10, and government web standards.*
