# Paradise Promises — Engineering & Design Rules

These rules govern every architectural, engineering, design, copy, SEO, accessibility, security, and workflow decision for the **Paradise Promises** web platform. Every future AI session and contributor MUST read and follow this document before touching any file.

## Project Context

- **Platform model**: One Next.js website operating as three distinct business websites under one codebase and one root layout:
  - **Gateway (`/`)**: Landing gateway with three navigation buttons — **Travel**, **Company Formation**, and **[Third Business — TODO: confirm exact business name and route slug before building]**. Clicking a button opens that business inside the same Next.js site using client-side navigation (`next/link`) with a smooth transition and **no full page reload**.
  - **Company Formation (`/formation/...`)**: Built **first** (~30 pages).
  - **Travel (`/travel/...`)**: Built **later** (60+ pages).
  - **Third Business (`/<third-slug>/...`)**: Built **later**; module isolation must make adding both Travel and the third business clean and low-friction.
- **Target market**: Businesses in **Saudi Arabia**, serving **Pakistani and international owners**.

---

## 1. Stack

### Currently Installed Setup (Verified in Workspace)

- **Package manager & runtime**: `npm` with `package-lock.json` (`package.json` name: `pardise-promises`, private).
- **Framework**: Next.js `16.4.6` using the **App Router** (`app/` directory, typed `LayoutProps<"/">` in `app/layout.tsx`) and **Turbopack** (`turbopack.rules["*.css"]` in `next.config.ts`).
- **Next.js config flags currently present**: `cacheComponents: true` and `partialPrefetching: true` in `next.config.ts`.
- **UI runtime**: React `19.3.0` and React DOM `19.3.0`.
- **Language**: TypeScript `^5` (`tsconfig.json`: `"strict": true`, `"target": "ES2017"`, `"moduleResolution": "bundler"`, `"jsx": "react-jsx"`, `"noEmit": true`, path alias `"@/*": ["./*"]`).
- **Styling**: Tailwind CSS `4.3.3` with `@tailwindcss/turbopack` `4.3.3` (v4 CSS-first setup in `app/globals.css` via `@import "tailwindcss";` and `@theme inline`; no `tailwind.config.*`).
- **Fonts**: `next/font/google` (starter `Geist` and `Geist_Mono` in `app/layout.tsx` until final brand typography is selected).
- **Linting**: ESLint `^9` flat config in `eslint.config.mjs` (`eslint-config-next/core-web-vitals`, `eslint-config-next/typescript`).
- **Existing npm scripts**: `dev` (`next dev`), `build` (`next build`), `start` (`next start`), `lint` (`eslint`).

### Version Stability Rule

- **Never** install, upgrade, downgrade, or remove any package, or change dependency versions, `tsconfig.json`, `next.config.ts`, or `eslint.config.mjs`, without explicit owner approval.
- Before writing Next.js code, consult `node_modules/next/dist/docs/` for Next.js `16.4.6` APIs and breaking changes.

### Recommended Setup (To Do ONLY When the Owner Asks)

- Install `prettier` + `prettier-plugin-tailwindcss` and add `"format"` / `"format:check"` scripts in `package.json`.
- Add `"typecheck": "tsc --noEmit"` script in `package.json`.
- Install `zod` for runtime validation of forms, external payloads, and environment variables.
- Install one agreed icon library (for example `lucide-react`) — confirm the choice before installing.
- Enable `"noUncheckedIndexedAccess": true` in `tsconfig.json`.
- Add `output: "standalone"` and production HTTP security `headers()` in `next.config.ts`.
- Create `.env.example` and a validated server/client environment module.
- Add automated accessibility and Lighthouse verification tooling (for example Playwright + `@axe-core/playwright`).

---

## 2. Routes and Folders

### Multi-Business Route Groups

Use Next.js **Route Groups** under one root layout (`app/layout.tsx`), giving each business its own `layout.tsx`, header, footer, theme tokens, and route boundaries (`error.tsx`, `not-found.tsx`, `loading.tsx`):

- `app/layout.tsx` — Root HTML shell (`<html>`, `<body>`, global fonts, base CSS tokens, root metadata defaults).
- `app/(gateway)/` — Gateway landing page (`/`) with its own layout, chrome, and theme tokens.
- `app/(formation)/formation/...` — Company Formation routes (`/formation/...`).
- `app/(travel)/travel/...` — Travel routes (`/travel/...`).
- `app/(third)/<third-slug>/...` — Third business routes (`/<third-slug>/...`).

Every page MUST have a real, crawlable, SEO-friendly `kebab-case` URL (`/formation/...`, `/travel/...`, etc.) — never hash-only or state-only pseudo-pages.

### Mandatory Folder Structure

- `app/`: route groups `(gateway)`, `(formation)`, `(travel)`, `(third)`, `api/` (if needed), `sitemap.ts`, `robots.ts`, root `layout.tsx`, `not-found.tsx`.
- `components/ui/`: shared domain-agnostic UI primitives (`Button`, `Input`, `Card`, `Accordion`, etc.).
- `components/sections/`: split into `shared/`, `gateway/`, `formation/`, `travel/`, `third/`.
- `components/layout/`: split into `shared/`, `gateway/`, `formation/`, `travel/`, `third/` (per-business headers, footers, navigation).
- `lib/`: pure utilities, `zod` schemas, env validation, SEO/JSON-LD builders, rate limiting, mail/webhook adapters, hooks.
- `content/`: typed content files and data-access layer split into `shared/`, `gateway/`, `formation/`, `travel/`, `third/`.
- `config/`: site-wide configuration (brand details, phone, email, WhatsApp, addresses, social links, navigation, per-business config).
- `styles/`: central design tokens, logical CSS utilities, and per-business theme overrides.
- `types/`: shared TypeScript types and domain interfaces (or colocated `types.ts` owned by each module).
- `public/images/`: static assets organized by `shared/`, `formation/`, `travel/`, `third/`.

---

## 3. Production-Level Architecture and Clean Code (Mandatory for Every File)

- **Production mindset**: Treat this as a long-lived commercial codebase maintained by other developers. Follow industry standards for production Next.js applications—never quick demo shortcuts.
- **Modular boundaries**: Organize by feature and responsibility. Each business (`gateway`, `formation`, `travel`, `third`) is an isolated module with its own components, content, and config.
  - Shared code lives **only** in shared folders (`components/ui`, `components/sections/shared`, `components/layout/shared`, `lib`, `config`, `styles`, `types`).
  - **No circular imports**.
  - **Cross-business import ban**: One business module MUST NEVER import from another business module (`formation` must never import from `travel` or `third`, and vice versa).
- **Separation of concerns**: UI components contain **no business logic, no data fetching, and no hard-coded content**. Logic belongs in `lib/` (or hooks), content in `/content`, configuration in `/config`, and types in `types/` or colocated with the owning module.
- **One responsibility per file**: Keep files small and focused. If a file passes about **150 lines** or handles more than one job, split it. Keep functions short and single-purpose with shallow nesting and early returns.
- **Reuse before creating**: Always check for an existing component, hook, token, or utility first. Never duplicate code. Build reusable page templates (such as service page and license page templates) once and drive them with typed data.
- **Naming**: `PascalCase` for React components and types; `camelCase` for functions, variables, and hooks; `kebab-case` for file names, folder names, and routes. Use clear, descriptive names—no abbreviations and no placeholder names like `temp`, `test`, or `data2`.
- **TypeScript**: Keep `"strict": true` with explicit types for all props, functions, and data. Never use `any`; never use non-null assertions (`!`) without a documented reason. Validate all external input (forms, query params, webhooks, API payloads, environment variables) with `zod`.
- **Error handling**: Provide `error.tsx`, `not-found.tsx`, and `loading.tsx` where needed. Handle form and external-service failures gracefully with user-visible recovery states—never fail silently.
- **Configuration**: Validate environment variables at startup, document all variables in `.env.example`, and never hard-code secrets or URLs. Site-wide settings (name, phone, email, WhatsApp, addresses, social links, navigation) live in one `/config` location.
- **Consistency**: Before writing any code, read `AGENTS.md`, check `node_modules/next/dist/docs/` for Next.js `16.4.6` guidance, and read similar existing files so new code follows established patterns exactly.
- **Project hygiene**: Zero unused files, imports, variables, or dependencies. Zero commented-out code, `console.log` statements, or temporary files. Keep the directory tree clean and predictable. Comment only the non-obvious *why*, never the *what*. Use **Conventional Commits** (`feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, `style:`, `test:`, `build:`).
- **Documentation**: Maintain `README.md` explaining how to run, structure, and deploy the project, and update it whenever the project structure changes.
- **Rule conflict guard**: If a request from the owner would break any rule in `AGENTS.md`, stop, explain the problem, and propose a compliant alternative before writing any code.

---

## 4. Content Layer

- All page text, metadata, FAQs, steps, pricing/fee notes, and structured data live in typed files under `/content`—never hard-coded inside JSX components.
- Access content exclusively through a typed data-access layer (for example `getFormationServiceBySlug`, `getAllFormationSlugs`, `getTravelPackageBySlug`) so a headless CMS (**Sanity**, **Strapi**, or **Payload**) can replace local files later without touching any UI component or page template.

---

## 5. Design System

- **Tokens first**: Define color palette, typography scale, spacing scale, border radii, shadows, z-index scale, and motion tokens in one central place (`/styles` wired to Tailwind v4 `@theme inline` in `app/globals.css`), with vertical theme overrides scoped per business layout.
- **Token-only components**: Components MUST use design tokens only—never hard-coded hex/rgb colors, arbitrary pixel spacing, ad-hoc radii, or random shadows.
- **Reusable component set**: Maintain a small, cohesive set of UI primitives in `components/ui/` with explicitly documented variants and states.

---

## 6. Design Quality

- Deliver a **premium corporate aesthetic** suited to a Saudi Arabian company-formation consultancy serving Pakistani and international owners: authoritative, structured, generous spacing, refined hierarchy, and hand-crafted by a senior designer.
- **Brand colors, fonts, and logo**: **Wait for the logo, then derive the palette and brand typography from it.** Keep neutral placeholder tokens until official brand assets arrive.

### Owner-Approved Section & Visual Style Preferences

- **Bright, full-viewport heroes**: Prefer bright daylight architectural photography (never dark or muddy overlays), fill the initial desktop viewport cleanly without trailing white gaps, and scale hero typography generously so copy holds strong visual weight alongside the imagery.
- **Structured floating transitions**: When straddling elements across section seams (such as a `40% / 60%` hero-to-content overlap), use crisp elevated architectural cards with gold top accents and clean spacing—avoid heavy dark shapes, oversized circles, or stranded floating pills over photography.
- **Split equal-height cards & deliberate focus**: Prefer individually spaced, equal-height cards over flat joined grids, and highlight flagship cards as active by default with an inverted hover state where appropriate.
- **Bare icons & purposeful numbering**: Render generously sized, clearly visible standalone icons (`lucide-react`) with no boxes, fills, or border frames around them. Use sequential numbering (`01`, `02`, ...) **only** where order matters (such as process timelines)—never add decorative numbering to unordered cards or lists.
- **Tonal rhythm & restrained textures**: Alternate distinct section surfaces (white, warm limestone sandstone, deep emerald, soft sage tint) for clear separation, and keep decorative textures subtle and localized (such as corner-only wave dot accents framing open margins, or fixed-background reveal bands) without cluttering center copy.
- **Calm, executive motion**: Use smooth, GPU-composited scroll-triggered reveals (`data-reveal` observed via `ScrollRevealObserver` inside `PageTransition`), subtle hover lifts, and gentle hero slide motion—all strictly respecting `prefers-reduced-motion: reduce`.

---

## 7. Banned "AI Look" Patterns

Strictly forbidden across all pages:

- Purple-blue gradient blobs or glowing mesh orbs
- Glassmorphism (`backdrop-blur` cards) everywhere
- Repeating the same 3-card icon grid on every page
- Emojis used as UI icons or bullet markers
- Default unthemed UI-kit appearance
- Generic stock hero text
- Inconsistent spacing or border radius
- Random or heavy drop shadows
- Everything centered by default
- `lorem ipsum` text
- Fake client logos, invented metrics/numbers, or fabricated testimonials

Enforce instead:

- **One icon set only** across the entire project.
- **Purposeful layout variety** between pages.
- **Subtle motion** that respects `prefers-reduced-motion: reduce`.

---

## 8. Copy Rules

- **100% original text**: **NEVER** copy text, images, logos, or layout code from any other website, explicitly including `rapidformations.com.sa`.
- **Plain, specific, human copy**: Write clear, concrete prose for founders with zero filler and zero banned buzzwords (**"unlock"**, **"seamless"**, **"elevate"**, **"empower"**, **"streamline"**, **"cutting-edge"**, **"game-changer"**).
- **Zero fabrication**: **NEVER** invent any claim, number, timeline, fee, license rule, address, client name, or testimonial.
- **Missing facts**: If a fact is missing or unverified, ask the owner or mark it explicitly as a `TODO` for verification.

---

## 9. Images

- Always use `next/image` with explicit `width`/`height` (or `fill` inside an explicit aspect-ratio container), accurate `sizes`, descriptive `alt` text (or `alt=""` if purely decorative), and consistent aspect ratios to avoid layout shift.
- Use clearly marked local placeholder components or assets until real photography, brand marks, and illustrations arrive.

---

## 10. SEO

- Use Next.js Metadata API (`metadata` / `generateMetadata`) on every page with unique titles, descriptions, `metadataBase`, **canonical URLs** (`alternates.canonical`), **OpenGraph**, and **Twitter** cards.
- Provide programmatic `app/sitemap.ts` (`sitemap.xml`) and `app/robots.ts` (`robots.txt`).
- Render JSON-LD structured data (`Organization`, `Service`, `FAQPage`, `BreadcrumbList`) via shared typed helpers.
- Enforce **one `<h1>` per page**, clean sequential heading order (`h1` -> `h2` -> `h3`), and purposeful internal linking across hubs and service pages.

---

## 11. Performance

- Load fonts exclusively through `next/font`.
- **Server Components by default**: Keep `"use client"` strictly on minimal leaf interactive components to keep client JavaScript tiny; lazy-load heavy non-critical interactive widgets with `next/dynamic`.
- Maintain zero Cumulative Layout Shift (CLS).
- **Targets**: **Lighthouse 90+ on mobile** for **Performance**, **Accessibility**, **Best Practices**, and **SEO**.

---

## 12. Accessibility

- Conform to **WCAG 2.2 AA** on every page and interaction.
- Ensure complete keyboard navigation (logical tab order, skip link, `Escape` dismissal), high-contrast `:focus-visible` indicators, semantic HTML landmarks (`header`, `nav`, `main`, `section`, `footer`) and native `<button>`/`<a>` controls, explicit form `<label>`/`aria-live` errors, and sufficient color contrast.
- Use ARIA attributes only where native HTML semantics are insufficient.

---

## 13. Lead Capture

- Validate all forms on both client and server using `zod` schemas with server-side handling (Route Handlers or Server Actions).
- Protect endpoints with a hidden **honeypot** field and **rate limiting**, and show accessible loading/success/failure states.
- On valid submission:
  1. Send an **email notification** to the team.
  2. Send a **webhook to a Google Sheet** recording submitted fields and the **source page** path/URL.
- Provide **WhatsApp click-to-chat** buttons (`https://wa.me/...`) with context-specific prefilled messages.
- Phone numbers, email addresses, and WhatsApp numbers MUST come from **one central `/config` file**.

---

## 14. Internationalization Readiness

- Always use **CSS logical properties** (`margin-inline`, `padding-inline`, `inset-inline-start/end`, `text-align: start/end`, and Tailwind logical classes `ps-*`, `pe-*`, `ms-*`, `me-*`, `start-*`, `end-*`, `text-start`, `text-end`) instead of physical `left`/`right`.
- Keep all copy and labels externalized in `/content` and `/config` with an i18n-ready structure so **Arabic (RTL)** can be added later without rewriting components.

---

## 15. Security

- Configure strict HTTP security headers in `next.config.ts` (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options` / `frame-ancestors`, `Referrer-Policy`, `Permissions-Policy`).
- Keep zero secrets in the repository; maintain `.env.example` and keep `.env*` gitignored.
- Sanitize and validate all input on the server (including HTML escaping in email bodies and spreadsheet formula-injection neutralization `=`, `+`, `-`, `@` before Google Sheet export).
- Run regular dependency audits (`npm audit`) and patch vulnerabilities promptly with owner approval.

---

## 16. Deployment

- Must run cleanly on a **Node.js host** or **Vercel** with Next.js `output: "standalone"`.
- Avoid runtime reliance on local writable disk storage so deployments work cleanly in both standalone Node servers and serverless environments.

---

## 17. Definition of Done for Every Future Task

Every future task is incomplete until all of the following pass and are reported:

1. **Typecheck, lint, format check, and production build** (`npm run build`) pass with zero errors and no unexplained warnings *(note explicitly if format/typecheck scripts are not yet added)*.
2. **Responsive verification** at **360 px**, **768 px**, **1024 px**, and **1440 px** viewports with no overflow, clipping, or layout breakage.
3. **Zero console errors**, runtime exceptions, or hydration warnings.
4. **Accessibility and Lighthouse checks** verified against WCAG 2.2 AA and 90+ mobile scores on affected pages.
5. **Short change summary** listing modified files, exact commands and results observed, and any open questions or `TODO` items.

---

## 18. Working Method

- Work **one small step at a time**, doing **only** what the owner asks in the current task.
- If required information, facts, or brand assets are missing, **ask a numbered list of questions** instead of guessing.
- Never skip or relax a rule to save time.
- Never modify, create, or delete files outside the scope of the current task.

---

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
