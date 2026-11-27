# Ada Psychiatry

Marketing website for Ada Psychiatry, a psychiatric practice in Chandler, Arizona.
Built with Next.js (App Router), Tailwind CSS and MUI from the Figma designs.

| Route                 | Page                               |
| --------------------- | ---------------------------------- |
| `/`                   | Home                               |
| `/mental-health`      | Mental Health (treatment overview) |
| `/mental-health/adhd` | ADHD (condition page template)     |

## Tech stack

| Concern    | Choice                                                                     |
| ---------- | -------------------------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Cache Components, static prerendering), React 19   |
| Language   | TypeScript (strict)                                                        |
| Styling    | Tailwind CSS v4, design tokens in `src/app/globals.css`                    |
| UI library | MUI (Accordion, Menu, Drawer, Collapse)                                    |
| Carousels  | Swiper (hero cross-fade, testimonials), loaded on the client only          |
| Animation  | Framer Motion (`LazyMotion`) and CSS transitions                           |
| Quality    | ESLint (`eslint-config-next`), Prettier with `prettier-plugin-tailwindcss` |

## Getting started

Requires Node.js 20.9 or newer (`.nvmrc` pins 24).

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL for production
npm run dev                  # http://localhost:3000
```

| Script              | Purpose                                    |
| ------------------- | ------------------------------------------ |
| `npm run dev`       | Development server                         |
| `npm run build`     | Production build                           |
| `npm start`         | Serve the production build                 |
| `npm run typecheck` | Generate route types and run `tsc`         |
| `npm run lint`      | ESLint                                     |
| `npm run format`    | Format with Prettier                       |
| `npm run check`     | Type check, lint and formatting check (CI) |

### Environment

| Variable               | Description                                                                                                                                                  |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Public URL without a trailing slash. Used for canonical URLs, the sitemap and Open Graph links. Falls back to Netlify's `URL`, then `http://localhost:3000`. |

## Deployment (Netlify)

`netlify.toml` sets the build command (`npm run build`) and output (`.next`). Netlify
detects Next.js and applies its adapter automatically, and reads the Node.js version from
`.nvmrc`.

1. Create a site from the repository; the settings are picked up from `netlify.toml`.
2. Canonical URLs, the sitemap and share links use the Netlify site URL by default. For a
   custom domain, set `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.example.com`) under
   Site configuration → Environment variables and redeploy.

## Project structure

```
src/
  app/
    layout.tsx              root layout: fonts, providers, default metadata, clinic JSON-LD
    (site)/                 home and treatment pages
    (condition)/            condition pages (adds the utility bar)
      mental-health/[condition]/page.tsx
    not-found.tsx, sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx, icons
  proxy.ts                  real 404 status for unknown condition slugs
  components/
    layout/                 SiteChrome, Header (+ StickyHeader, NavDropdown, MobileNav,
                            MobileNavPanel), Footer, UtilityBar
    sections/
      home/                 home page sections; hero/ and testimonials/ hold the carousels
      treatment/            treatment page sections (intro, condition grid, CTA, blogs)
      condition/            condition page sections (hero, overview, symptoms, details, banner)
      shared/               sections used on several pages (FAQ)
    ui/                     building blocks: GoldButton, Accordion, MarkerList, FramedImage,
                            CircleImage, WaveDivider, HexagonPagination, CarouselToggle,
                            Reveal, Logo, StepIcon, icons
    seo/                    JsonLd
    providers/              MUI theme and Emotion cache, Framer Motion
  content/                  page copy and image imports, one file per page
    conditions/             one file per condition, the slug list and the registry
  config/site.ts            site name, URL, description, share image
  hooks/                    useCarouselAutoplay
  lib/                      cn(), routes, metadata helper, structured data, motion constants
  types/content.ts          content types shared by content files and components
  theme/muiTheme.ts         MUI theme aligned with the Tailwind tokens
  assets/                   images grouped by page, and the SVG logo
```

## How it is put together

- **Content-driven pages.** Components are presentational. Copy, links and images live
  in `src/content` and are typed by `src/types/content.ts`, so copy changes never touch
  component code.
- **Route groups.** `(site)` and `(condition)` share the root layout and wrap pages in
  `SiteChrome`. Condition pages add the "Contact Us | Patient Portal" bar from the design.
- **Adding a condition page.** Add the slug to `src/content/conditions/slugs.ts`, create
  `src/content/conditions/<slug>.ts` exporting a `ConditionPageContent`, and add it to the
  registry in `src/content/conditions/index.ts` (TypeScript requires content for every
  slug). Point the matching card in `src/content/mental-health.ts` at
  `routes.condition("<slug>")`. The page, metadata, sitemap entry and structured data
  follow from that.
- **Styling.** Tailwind utilities with tokens (`cream`, `sand`, `gold`, `ink`, `muted`…)
  and a few custom utilities (`container-site`, `container-content`, `heading-section`,
  `text-body`, `bg-gold-gradient`) in `globals.css`. `cn()` merges class names so
  `className` overrides resolve correctly. MUI styles sit in a CSS layer below Tailwind.
- **Carousels.** Swiper runs in the browser only. Each carousel's first slide is
  prerendered as static HTML and the carousel takes over once its chunk has loaded, so
  the headline, image and first review are in the initial response.

## Accessibility

- Skip link, landmark regions and labelled sections; one `h1` per page.
- Keyboard-reachable cards with visible focus, menus with `aria-expanded`/`aria-controls`,
  and a labelled modal dialog for the mobile menu.
- Carousels have a pause/play control and don't autoplay when the user prefers reduced
  motion. Scroll animations respect the same setting and stay visible without JavaScript.

## SEO and performance

- Per-page title, description, canonical URL, Open Graph and Twitter metadata through
  `createPageMetadata` (`src/lib/metadata.ts`), with a generated share image.
- `sitemap.xml`, `robots.txt`, web app manifest, SVG favicon and Apple touch icon.
- JSON-LD: `MedicalClinic` on every page, plus `BreadcrumbList` and `MedicalWebPage`.
- Every page is prerendered at build time. Images go through `next/image` (AVIF/WebP,
  responsive `sizes`, blur placeholders, preloaded LCP image) and fonts are self-hosted
  with `next/font`.
- The header is server-rendered; Swiper and the mobile menu drawer load on demand.
- Security headers and image cache lifetime are configured in `next.config.ts`.

## Content notes

- FAQ answers other than the first on each page, and condition descriptions other than
  Depression, are placeholders for the practice to replace. FAQ structured data
  (`FAQPage`) should be added once the final answers exist.
- Links to pages that don't exist yet (blog, legal, fees, other conditions, patient
  portal, social profiles) point to `#`.
- Home hero slides 2 to 5 reuse the first slide's photo until final slider content exists.
