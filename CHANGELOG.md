# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-11-28

First release of the Ada Psychiatry marketing site, built from the Figma designs.

### Added

- **Home page** (`/`): hero slider, founder, treatment focus, mission banner, services,
  "Why choose us" accordion, testimonials carousel, four-step process, states served,
  FAQ and footer.
- **Mental Health page** (`/mental-health`): intro, condition grid with hover/focus
  descriptions, consultation call to action and recent blog posts.
- **ADHD page** (`/mental-health/adhd`): condition template with hero, overview,
  symptom lists for adolescents and adults, causes and treatment rows, treatment banner,
  FAQ and closing call to action. New conditions only need a content file.
- **Shared layout**: sticky header with dropdown menus, mobile drawer, footer, and a
  utility bar on condition pages (route groups `(site)` and `(condition)`).
- **Reusable UI**: `GoldButton`, `SectionHeading`, `Accordion` (MUI), `MarkerList`,
  `FramedImage`, `CircleImage`, `WaveDivider`, `HexagonPagination`, `CarouselToggle`,
  `Reveal`, `Logo` and an inline SVG icon set.
- **SEO**: per-page titles, descriptions and canonical URLs, Open Graph and Twitter
  cards with a generated share image, `sitemap.xml`, `robots.txt`, web app manifest,
  SVG favicon and Apple touch icon, JSON-LD (MedicalClinic, BreadcrumbList,
  MedicalWebPage), and a real 404 status for unknown condition URLs.
- **Performance**: all pages statically prerendered (carousels hydrate over a
  prerendered first slide), `next/image` with AVIF/WebP and long cache lifetimes,
  self-hosted fonts via `next/font`, preloaded LCP images, a server-rendered header, and
  Swiper, the mobile menu drawer and the animation bundle loaded on demand.
- **Accessibility**: skip link, landmark regions, labelled sections, one `h1` per page,
  keyboard-reachable card links with visible focus, accessible menus and mobile dialog,
  carousel pause/play controls, and reduced-motion support.
- **Tooling**: Prettier with Tailwind class sorting, `typecheck`, `format` and `check`
  scripts, `.nvmrc`, `.env.example` and security headers in `next.config.ts`.

### Known content gaps

- FAQ answers (except the first on each page) and condition descriptions (except
  Depression) are placeholders awaiting copy from the practice.
- Pages that are not built yet (blog, legal, fees, other conditions, patient portal)
  and social profiles link to `#`.
