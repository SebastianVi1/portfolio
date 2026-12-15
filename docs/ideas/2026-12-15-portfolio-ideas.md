# Portfolio ideas — 2026-12-15

## Opportunity (inferred from CONTEXT.md and the ADRs, please correct me)

- **Product:** Sebastian's portfolio (Astro, ES/EN, dark + turquoise, 3D hero).
- **Objective:** turn visitors into quote requests (primary: small-business **clients**) and interview requests (secondary: **recruiters**).
- **Desired outcomes:** more WhatsApp/email quote requests; recruiters finding proof of engineering depth fast.
- **Already built:** hero 3D, ticker, bento project grid, services + timeline, about, contact, reading-progress line, Construx detail page.
- **Gaps visible in the repo:**
  - Only Construx has a case study (the glossary defines "Caso de estudio" but the other projects are cards).
  - No downloadable CV.
  - No contact form or scheduling.
  - No `site` URL, so no sitemap or canonical URLs.
  - No analytics, so nothing is measured.
  - No testimonials or results.

## Ideas by perspective

### Product Manager
1. **Case studies for creditdaniela.com and JCMF.** Problem → solution → result, in the same format as Construx.
2. **Guided quote brief.** 3 quick questions (business type, what you need, timeline) that prefill the WhatsApp message.
3. **"What's included" packages without prices.** Landing / full site / site + system, with scope and delivery time (respects ADR-0004: no public prices).
4. **Social proof block.** One client quote plus 2-3 hard numbers (load time, Lighthouse score, languages shipped).
5. **Recruiter lane.** A `/cv` page (printable) with stack, Construx engineering depth, and links. It also unblocks the open CV question.

### Product Designer
1. **Audience switch.** "I have a business / I'm hiring" toggle that reorders sections and swaps the CTA copy.
2. **Warm theme option.** A light/cream theme to offset the "cold neon dev portfolio" risk named in ADR-0006.
3. **Auto-scrolling screenshot on card hover.** Shows how each site feels without leaving the page.
4. **Accent takeover for Construx.** The accent shifts turquoise → orange only while the Construx section is in view, which reinforces that orange is exclusive to it.
5. **Magnetic CTA and cursor labels.** The WhatsApp button pulls toward the cursor, and the cursor reads "Ver" over project cards. Reuses the existing `fx.ts` pointer effects.

### Software Engineer
1. **Analytics on the funnel.** Privacy-friendly pageviews plus click events on the WhatsApp, email and project CTAs.
2. **SEO foundation.** Set `site`, sitemap, `hreflang` for es/en, JSON-LD (`ProfessionalService`), and per-page OG images generated at build time.
3. **Build-time Lighthouse badges.** Query the PageSpeed API for each live project and render real scores on the cards.
4. **Contact form on a serverless function** with bot protection (Turnstile), which resolves the open "forms service" question.
5. **"Currently shipping" strip.** Pulls recent public GitHub activity at build time into the ticker.

## Top 5 (prioritized)

| # | Idea | Source | Why it ranks here |
|---|---|---|---|
| 1 | **Case studies for client sites** | PM | Biggest trust gap for the primary audience. The format already exists in the glossary and the Construx page. |
| 2 | **Guided quote brief → WhatsApp** | PM + Designer | Lowers the "what do I even write?" barrier on the main CTA. Small effort: no backend, only a prefilled `wa.me` link. |
| 3 | **Analytics + SEO/OG foundation** | Engineer | Without measurement, none of the other ideas can be validated. Cheap, and it makes shared links look professional. |
| 4 | **Audience switch + recruiter CV page** | Designer + PM | Serves the secondary audience without touching the client-first hero (ADR-0001). |
| 5 | **Live proof: Lighthouse badges + availability badge** | Engineer + PM | Turns "I build fast sites" into evidence. Availability ("2 spots open in January") adds honest urgency. |

Honorable mention: warm theme option (high differentiation, but bigger design and maintenance cost).

## Per-idea reasoning and assumptions to validate

### 1. Case studies for client sites
- **Why:** clients decide on evidence. Cards say what was built, not what changed for the business.
- **Assumptions:**
  - The clients will share a result or a quote (even qualitative).
  - Visitors open detail pages (check with the analytics from #3).
  - JCMF, an example site with no real client, can still carry a case study if it's labelled as an example.

### 2. Guided quote brief → WhatsApp
- **Why:** an empty chat is a friction point. Structured input gives Sebastian a better first message and gives visitors a sense of progress.
- **Assumptions:**
  - Visitors prefer 3 taps over typing freely.
  - A longer prefilled message doesn't hurt conversion.
  - WhatsApp is still the right channel (otherwise add email and form fallbacks).

### 3. Analytics + SEO/OG foundation
- **Why:** it's the base for deciding which ideas to keep. Link previews matter because WhatsApp is the main sharing channel.
- **Assumptions:**
  - A hosting URL is enough to start (no custom domain, per CONTEXT.md). Canonical URLs and the sitemap need `site` set once the final URL is known.
  - Event tracking can stay cookie-free, so no consent banner is needed.

### 4. Audience switch + recruiter CV page
- **Why:** it separates the two audiences with no clutter, and answers the pending CV decision.
- **Assumptions:**
  - Recruiters actually arrive at the site (confirm with referrers).
  - A toggle is discovered and used. Alternative: infer from the `?ref=` / LinkedIn referrer.
  - The CV rewrite will be ready.

### 5. Live proof badges
- **Why:** a numeric claim next to each project is more credible than adjectives.
- **Assumptions:**
  - Client sites score well, so check the numbers before publishing anything.
  - Sebastian will keep the availability badge current. If not, it goes stale and hurts trust.

## Suggested order

1. Analytics + SEO/OG (small, unlocks measurement).
2. Guided quote brief.
3. Case studies (needs input from clients, so ask them early).
4. CV page + audience switch.
5. Proof badges.
