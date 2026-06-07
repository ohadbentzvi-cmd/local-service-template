# Redesign Playbook — Agent Instructions

You are redesigning a local-service business website for conversion. You have been given:

1. **This repo** — an Astro 6 + Tailwind v4 template, already scaffolded (see `README.md` and `src/config.ts`).
2. **A target URL** — the existing website to replace.
3. **These instructions.**

Your job: turn the existing site's content into a fast, modern, conversion-optimized site built on this template. When you finish, the site should build cleanly, look great on mobile and desktop, and be ready to deploy.

---

## Golden rules (do not break these)

1. **Work only inside this repo.** Do not touch other directories.
2. **`src/config.ts` is the single source of truth.** Every business fact (name, phone, services, reviews, hours, copy) lives there. Components already read from it — never hardcode business data into components or pages.
3. **Keep the design system.** The navy (`#0F1F3D`) + orange (`#F97316`) palette, Plus Jakarta Sans + Inter fonts, and the CSS utilities in `src/styles/global.css` are deliberate. Do not restyle the brand or introduce new accent colors.
4. **Orange is for CTAs and accents only.** Never use orange as a section background or for body text. It signals "click here." Overusing it cheapens the brand.
5. **Every page uses `Layout` + `Nav` + `Footer`.** Inner pages use the `PageHero` component for their header.
6. **Preserve real content.** Use the real business name, real phone number, real reviews, real services from the target site. Do not invent fake testimonials or stats if real ones exist. If a number can't be verified, use an honest, conservative claim.
7. **No em dashes in copy. No AI filler words** (delve, crucial, robust, comprehensive, seamless). Write like a confident local business owner.

---

## The conversion philosophy

Every section moves the visitor through **Anxiety → Trust → Action**. Hiring a local service (mover, plumber, cleaner, etc.) is stressful: "Will they overcharge me? Show up late? Break my stuff?" Each section removes one obstacle.

- **Hero:** State who you are, who you serve, and the single biggest reason to trust you. One primary CTA (estimate), one secondary (call).
- **Trust bar:** Immediately reinforce: licensed, insured, rated, local.
- **Stats / Why Us:** Concrete proof, not adjectives. "2,000+ jobs" beats "experienced."
- **Services:** Show what you do with photos and one-line value props.
- **How it works:** Remove process anxiety. Make booking feel easy (3 steps).
- **Testimonials:** Social proof with real names and star ratings.
- **Pricing:** Kill the "how much will this cost?" fear. Be transparent about the model even if exact prices vary.
- **FAQ:** Handle every remaining objection in writing.
- **CTA:** One clean estimate form, repeated trust points beside it.

If the existing site buries its award, hides its phone number, has a giant form above the fold, or leads with the company name instead of a benefit — those are the conversion failures you are fixing.

---

## Workflow

Work through these phases in order. Use a todo list to track them.

### Phase 0 — Recon (scrape the target site)

Visit the target URL and every linked page. Use the `/browse` skill (gstack) for browsing — never other browser tools. Extract and record:

- **Business identity:** legal name, short name, tagline, year founded, the "story."
- **Contact:** phone (both display format and `+1...` E.164), email, address, hours, service radius.
- **Social links:** Facebook, Instagram, LinkedIn, etc.
- **Services:** every service offered, with descriptions. These become `config.services[]` and one detail page each.
- **Reviews/testimonials:** copy every real review with the customer name. These become `config.testimonials[]`.
- **Stats / awards:** number of jobs, years in business, ratings, any "best of" awards.
- **Service areas:** every city/county/region served.
- **Pricing model:** hourly vs flat, what's included, fees, cancellation policy, payment methods.
- **Jobs/careers** info if present.
- **Existing pages:** list every page so you can rebuild the full site map.

Write findings into a scratch file (`RECON.md`) so you don't lose them. Delete it before final commit.

### Phase 1 — Images

Download the target site's real images into `public/images/`. Real photos of the actual team, trucks, and work convert far better than stock.

- Logo → `logo.jpg`
- Team / hero photo → `hero-team.jpg`
- One photo per service → `service-<slug>.jpg`
- A social share image (1200×630) → `og-image.jpg`
- Any "about"/team/background photos you'll use on inner pages.

Pull them from the live site (inspect `<img>` src, og:image, CSS backgrounds). Optimize obviously huge files. If a needed image genuinely doesn't exist, note it and use the closest real photo rather than a stock placeholder.

### Phase 2 — Fill `src/config.ts`

This is the core of the work. Replace every placeholder with real data from Phase 0. Fill in:

- Business identity, contact, social, integrations
- `seo` (schema type — pick the most specific: `MovingCompany`, `Plumber`, `Electrician`, `HousePainter`, `HomeAndConstructionBusiness`, else `LocalBusiness`), rating, review count, service areas
- `hero` — write a benefit-driven headline. Pattern: `"[City]'s"` / `"Most Trusted"` (orange accent) / `"[Service] Team"`. Rewrite the subhead to lead with differentiators.
- `trustBar`, `stats`, `whyUs`, `howItWorks` — adapt copy to this business
- `services[]` — one entry per real service (name, slug, description, image, icon)
- `pricing.tiers[]` — model their actual pricing structure
- `faqs[]` — 8–10 real questions this business's customers ask, with honest answers
- `testimonials[]` — all real reviews
- `cta`, `footer` — final copy, charity badge only if real

Keep copy concrete and local. Match the business's actual voice.

### Phase 3 — Build the pages

The homepage (`src/pages/index.astro`) already assembles all sections from config. Build out the rest of the site to match the target's page map. Reference implementations for every page type exist in the sibling **UMovers project** (`bettersite-umoversllc`) — copy the structure and adapt, don't reinvent.

Standard page set:

| Page | Route | Notes |
|------|-------|-------|
| Home | `/` | Already built — verify it reads well |
| Service detail | `/<service-slug>` | One per `config.services[]`. PageHero + 2-col content (copy + photo) + feature checklist + Testimonials + CTASection |
| Pricing | `/pricing` | PageHero + pricing principles + PricingSection + payment info + FAQ(compact) + CTA |
| About | `/about` | PageHero + story + values + (charity if real) + CTA |
| Reviews | `/reviews` | PageHero + Google summary bar + all testimonials grid + CTA |
| FAQ | `/faq` | PageHero + full FAQSection (not compact) + CTA |
| Service areas | `/service-areas` | PageHero + area cards + full area list + CTA |
| Jobs | `/jobs` | PageHero + perks + requirements + application form |
| Privacy | `/privacy-policy` | PageHero + standard sections |
| Terms | `/terms-and-conditions` | PageHero + standard sections |

Adjust the set to the actual business — drop pages it doesn't need (e.g. no jobs page), add ones it does. Update `Nav.astro`/`Footer.astro` links only if you add/remove top-level pages; service links and most nav already come from config.

### Phase 4 — Visual QA

Run the dev server and screenshot every page at desktop (1280px) and mobile (390px) using `/browse`. Check:

- Hero reads clearly, CTA is obvious, trust signals visible
- Sections are not blank (scroll animations: `.fade-up` starts at opacity 0 — that's correct; verify content appears on scroll)
- Mobile: single column, nav hamburger works, green phone FAB shows
- No overflow, no broken images, no placeholder text left
- Forms render and the success state works

Fix anything that looks off. Iterate until each page looks polished.

### Phase 5 — Build & verify

```bash
npm run build
```

Must complete with **zero errors and zero warnings**. Fix any that appear. Confirm all expected routes are generated.

### Phase 6 — Hand off

- Delete `RECON.md` and any scratch files.
- Commit with a clear message.
- Tell the user: what pages were built, what images were sourced, and the **one** manual step remaining — set the real **Web3Forms key** in `config.ts` (`web3formsKey`) so the estimate form delivers. Point them to the deploy steps in `README.md`.

---

## Definition of done

- [ ] `src/config.ts` has zero placeholder values; all data is real and from the target site
- [ ] Every service from the target has a config entry and a detail page
- [ ] All real reviews captured in `config.testimonials[]`
- [ ] Real images downloaded to `public/images/` (logo, hero, per-service, og-image)
- [ ] Full page set built and linked in nav + footer
- [ ] `npm run build` passes with no errors or warnings
- [ ] Desktop and mobile screenshots reviewed for every page
- [ ] No leftover lorem/placeholder text, no fake testimonials, no broken images
- [ ] Scratch files removed, work committed

---

## Anti-patterns (avoid)

- Hardcoding business data in components instead of `config.ts`
- Inventing testimonials, stats, or awards that aren't real
- Adding new brand colors or fonts
- Using orange as a background or for paragraphs
- Stock-photo placeholders when real photos exist on the target site
- Multiple competing CTAs in the hero
- Walls of text — keep paragraphs short, lead with benefits
- Shipping without running `npm run build` and viewing the pages in a browser
