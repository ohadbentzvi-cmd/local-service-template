# Local Service Business Website Template

Astro 6 + Tailwind v4. Conversion-optimized. One config file to rule them all.

## Quick start

```bash
# 1. Clone / use as template
# 2. Install deps
npm install

# 3. Configure your business (interactive)
./setup.sh

# 4. Start dev server
npm run dev

# 5. Build for production
npm run build
```

## The one file you need to edit

**`src/config.ts`** — every piece of business data lives here:

| Key | What it controls |
|-----|-----------------|
| `name`, `shortName` | Business name in nav, footer, SEO |
| `phone`, `phoneE164` | All phone links across the site |
| `email` | Contact links |
| `address` | Schema markup |
| `hero.*` | Homepage hero: badge, headline, subhead |
| `stats[]` | Count-up stats section |
| `whyUs.*` | 3 differentiator cards |
| `howItWorks.*` | 3-step process section |
| `services[]` | Nav dropdown + service cards + service pages |
| `pricing.*` | 3-tier pricing section |
| `faqs[]` | FAQ accordion (all 10 questions) |
| `testimonials[]` | Google review cards |
| `cta.*` | CTA section copy + trust points |
| `footer.*` | Footer tagline, charity badge |
| `web3formsKey` | Form backend (get key at web3forms.com) |

## Pages included

| Route | File |
|-------|------|
| `/` | `src/pages/index.astro` |
| `/about` | Add from template |
| `/pricing` | Add from template |
| `/reviews` | Add from template |
| `/faq` | Add from template |
| `/service-areas` | Add from template |
| `/jobs` | Add from template |
| `/[service-slug]` | Add one per service |

Use the UMovers project as a reference for all inner pages.

## Images needed

Drop into `public/images/`:

```
logo.jpg          # Business logo (used in nav + footer)
hero-team.jpg     # Hero right-column photo
og-image.jpg      # Social share image (1200×630)
service-*.jpg     # One per service in config.services[]
```

## Deploy

```bash
npm run build     # Output → dist/
```

Deploy `dist/` to Vercel, Railway, Netlify, or any static host.

**Vercel:** Import repo → auto-detects Astro → click Deploy.

## Tech stack

- [Astro 6](https://astro.build) — static site generation
- [Tailwind CSS v4](https://tailwindcss.com) — utility-first CSS
- [Web3Forms](https://web3forms.com) — form backend (no server)
- Plus Jakarta Sans + Inter from Google Fonts
- IntersectionObserver for scroll animations
- Native `<details>` for FAQ accordions
- JSON-LD schema markup for local SEO
