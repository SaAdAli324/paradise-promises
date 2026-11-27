# Paradise Promises

Multi-department Next.js platform for **Paradise Promises**, governing **Paradise Formations**, **Paradise Promises Travels and Tours**, and **Shirka Daman Almaladh**. All engineering, design, copy, SEO, accessibility, and security rules are defined in [`AGENTS.md`](./AGENTS.md).

## Tech Stack

- **Next.js**: `16.4.6` (App Router, Turbopack, View Transitions)
- **React**: `19.3.0`
- **TypeScript**: `^5` (`strict: true`)
- **Tailwind CSS**: `4.3.3` (`@tailwindcss/turbopack`)
- **ESLint**: `^9` (`eslint-config-next`)

## Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` — Start the development server
- `npm run build` — Build for production
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
- `npx tsc --noEmit` — Run TypeScript typechecking

## Project Structure

- `app/(gateway)/` — Root department gateway (`/`)
- `app/(formation)/formation/` — **Paradise Formations** portal (`/formation`)
- `app/(travel)/travel/` — **Paradise Promises Travels and Tours** (`/travel`)
- `app/(third)/shirka-daman-almaladh/` — **Shirka Daman Almaladh** (`/shirka-daman-almaladh`)
- `components/` — Split into `ui/`, `layout/` (per vertical + shared), and `sections/` (per vertical + shared)
- `content/` — Typed content and data-access functions per vertical
- `config/` — Central site and department configuration
- `styles/` — Design tokens (`tokens.css`), per-vertical themes (`themes.css`), and View Transitions (`transitions.css`)
- `lib/` — SEO and metadata helpers
- `types/` — Shared TypeScript interfaces
- `public/` — Static logo assets organized by department folder

## Deployment

Targets a Node.js host or Vercel (`output: "standalone"` to be configured in `next.config.ts` when preparing deployment).
