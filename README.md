# College Website

A premium, fully responsive website for an international college.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Lucide React · Framer Motion

## Getting started

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL for production
npm run dev                  # http://localhost:3000
```

| Script              | What it does                         |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Start the development server         |
| `npm run build`     | Create a production build            |
| `npm run start`     | Serve the production build           |
| `npm run lint`      | Run ESLint                           |
| `npm run typecheck` | Generate route types and run `tsc`   |

## Project structure

```
src/
├── app/                 Routes, root layout, SEO files (robots, sitemap, manifest, OG image, icon)
├── components/
│   ├── layout/          Navbar, Footer
│   ├── ui/              Button, Container, Logo (reusable primitives)
│   ├── motion/          Animation wrappers (Reveal)
│   └── icons/           Inline brand/social icons
├── config/site.ts       College name, contact details, navigation, social links
├── lib/                 Fonts and utilities (cn)
└── types/               Shared TypeScript types
```

## Design system

Design tokens live in [`src/app/globals.css`](src/app/globals.css) under `@theme` and become Tailwind utilities:

- **Colors:** `navy-50…950` (primary), `gold-50…700` (accent), `ink`, `muted`, `line`, `surface`, `surface-alt`
- **Fonts:** `font-display` (Playfair Display, headings) and `font-sans` (Inter, body)
- **Type:** `text-display` (fluid hero size)
- **Depth:** `shadow-card`, `shadow-elevated`, `rounded-card`
- **Motion:** `ease-premium`
- **Utilities:** `eyebrow` (section label with gold rule), `gold-rule` (divider)

College details (name, contact, navigation) are placeholders in [`src/config/site.ts`](src/config/site.ts).

## Roadmap

- [x] Phase 1: project setup and design system
- [ ] Phase 2: homepage sections
