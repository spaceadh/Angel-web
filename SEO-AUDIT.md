# SEO audit against SEO-BRIEF.md (7 Dec 2026)

Checked on the live site (malaikastudios.co.ke, all 27 sitemap URLs plus /privacy) and in the code. Earlier work is in `docs/seo-audit-2026-11-09.md` and `docs/seo-playbook-2026-11-17.md`. This file only covers what the brief asks for.

**Verdict:** the technical base is already strong. The biggest gaps are the homepage H1, no trust content (team, reviews, Google Business Profile), no sticky mobile call button, and a few missing pages that match real services.

---

## What already meets the brief

- **Framework:** Next.js 16 App Router. Pages render on the server, so content, headings, links and meta tags are in the HTML. Navigation uses real `<a href>` links.
- **Titles and descriptions:** unique on every page, with no duplicates across the 28 URLs checked.
- **Headings:** exactly one H1 on every page.
- **Canonicals:** a self-referencing absolute HTTPS canonical on every page.
- **Social tags:** Open Graph and Twitter tags on every page, with branded 1200×630 cards (`lib/og-image.tsx`).
- **robots.txt and sitemap:** robots.txt allows crawling and points to the sitemap. The sitemap is generated, lists only canonical URLs, and gives blog posts real dates. Static pages leave out `lastmod` on purpose.
- **HTTPS and redirects:** HTTP 308-redirects to HTTPS. A trailing slash redirects to the version without one. The old host (malaikastudios.rotsi.co.ke) 301-redirects to the same path on the new domain. Old URLs `/projects/*` and `/services/digital-presence-audit` redirect.
- **404:** a custom 404 page that returns a real 404 status.
- **Schema:**
  - Site-wide: `ProfessionalService` with an offer catalogue and contact point, plus `WebSite`.
  - Service pages: `Service`, `AggregateOffer`, `FAQPage` and `BreadcrumbList`.
  - Blog posts: `BlogPosting`, `FAQPage` and `BreadcrumbList`.
  - Case studies: `CreativeWork` and `BreadcrumbList`.
  - Tools: `WebApplication` and `FAQPage`.
- **Service pages:** 750–1,030 words each, with audience, what's included, prices, case studies, FAQs and links to related services and guides.
- **Pricing:** real prices published (`/pricing`, from `lib/pricing.ts`). "How much does a website cost in Kenya?" is already live.
- **Fonts:** self-hosted with `next/font`.
- **Analytics and consent:** GA4 runs in Consent Mode. Meta, Brevo and Clarity load only after consent. Ahrefs analytics is cookieless. The privacy page discloses all of them.
- **Tracking:** `generate_lead` (WhatsApp), `email_click`, `match_cta_click`, plus tool, service and case-study events.
- **Form protection:** `/match` uses Turnstile, a honeypot and a per-IP throttle.
- **Search engines:** Bing verification tag is in place. IndexNow submits automatically.
- **HSTS** is set (by Vercel).

## Missing or broken

### Technical (I can fix)

1. **No `X-Content-Type-Options` or `Referrer-Policy` headers.** Add them in `next.config.ts`.
2. **`/privacy` is not in the sitemap.**
3. **The pricing page declares a second `LocalBusiness`** instead of pointing to the site-wide business by its `@id`. This gives Google two versions of the same business.
4. **Titles over 60 characters on 14 pages**, so Google cuts off the end, mostly the "| Malaika Studios" suffix. Worst: `/tools` (81), `/match` (79), `/pricing` (76), the Neighborhood Cocktails case study (84).
5. **Descriptions over 160 characters:**

   | Page | Characters |
   |---|---|
   | `/pricing` | 188 |
   | `/our-work/work/kumbusha` | 173 |
   | `/what-we-do/why-malaika` | 171 |
   | `/tools/whatsapp-link-generator` | 170 |
   | `/tools/mpesa-charges-calculator` | 166 |
   | `/match` | 165 |

6. **No `phone_click` event.** There's no tracked `tel:` link outside the footer.
7. **Only the blog has visible breadcrumbs.** Service pages, case studies and tools have breadcrumb schema but no visible trail.

### On-page

8. **The homepage H1 has no keyword.** It's the slogan "We build the website, and everything behind it." Service pages already solve this by putting a search phrase above the slogan inside the same H1. The homepage should do the same, e.g. "Web design company in Nairobi, Kenya".
9. **The homepage description** leads with the slogan, not "web design".
10. **The Our Work title** is "Digital Presence Case Studies". The brief targets "web design portfolio Kenya".

### Pages the brief lists that don't exist

These only make sense if the service is really sold. See the questions below.

| Brief page | Status |
|---|---|
| Website redesign | Missing |
| M-Pesa integration | Missing. The e-commerce page covers part of it |
| Website maintenance / hosting | Missing |
| Custom software, mobile apps, WordPress | Missing. Not listed as Malaika services |
| About / team | Missing. "Why Malaika" exists but has no named people |
| Terms of service | Missing |
| Industry pages | None yet. There is real work for restaurants/events (Neighborhood Cocktails) and online shops (Beads World Africa) |

### Trust (E-E-A-T)

11. **No team page.** No named people, photos or LinkedIn links.
12. **Blog posts are by "Malaika Studios"**, with no person, bio or profile URL.
13. **No testimonials or reviews** anywhere on the site.
14. **No street address** in the schema, only "Nairobi".
15. **`sameAs` points at Alvin's personal LinkedIn and Rotsi's X account**, not Malaika company profiles.

### Conversion

16. **No sticky mobile WhatsApp + Call bar.**
17. **No trust strip near the top** (client logos or project count).

### Off-site (owner only)

18. **www.malaikastudios.co.ke doesn't resolve.** Add it in Vercel and redirect it to the apex.
19. **No Google Business Profile link** yet (`site.googleBusinessUrl` is empty).

## Not measured

- **Lighthouse mobile scores.** The PageSpeed Insights free daily quota ran out and there's no local Chrome. Run https://pagespeed.web.dev/ on `/` and `/services/website-design-development`, or I'll run it next session.

## URL structure: recommendation

The brief suggests root URLs like `/web-design-nairobi/`. The site already has indexed URLs under `/services/…` with keyword-led titles and H1s. Moving them means redirects and a short ranking dip for a small gain. I recommend:

- Keep the current URLs.
- Put the brief's primary keywords in the titles, H1s and intros.
- Use root-level slugs only for new pages.

---

## Fixed on 7 Dec 2026 (not yet committed or deployed)

Owner decisions:
- Sells redesign, M-Pesa integration, maintenance & hosting, and custom software/apps.
- Business address is Nairobi only, with no street.
- Keep the `/services/…` URLs.
- Add a keyword line to the homepage H1.

What was fixed, by item number above:

- **1:** `X-Content-Type-Options`, `Referrer-Policy` and `X-Frame-Options` headers (`next.config.ts`).
- **2:** `/privacy` added to the sitemap.
- **3:** pricing offers point to the site-wide business (`#organization`).
- **4 and 5:** shorter titles and descriptions on the pages listed. The `/tools` page no longer mentions the hidden website calculator.
- **6:** `phone_click` event (`TrackedPhoneLink`). The footer phone and email links are now tracked.
- **8, 9 and 10:**
  - The homepage H1 now starts with "Web design company in Nairobi, Kenya".
  - The homepage has its own title and description.
  - The Our Work title targets "web design portfolio Kenya". The `/pricing` title targets "website design cost in Kenya".
- **New service pages:** `/services/website-redesign-kenya`, `/services/mpesa-integration`, `/services/website-maintenance-hosting-kenya` and `/services/custom-software-web-app-development`.
  - Each has an FAQ and Service/FAQ/Breadcrumb schema.
  - They're linked from the footer.
  - M-Pesa and custom software cite Kumbusha. Its STK Push wallet top-ups were checked in the Kumbusha backend.
- **Related services:** every service page now links to 3–4 hand-picked related services instead of all the others.
- **16:** a WhatsApp + Call bar pinned to the bottom of the screen on phones. It's hidden on `/match` and sits below the cookie banner.

## Still open

**I can do these next:**
- Visible breadcrumbs (item 7).
- A team/about page (item 11, needs owner input).
- Person authors for blog posts (item 12).
- A terms page.
- Industry pages for restaurants/events and online shops.
- The brief's §2.4 guides.

**Owner to confirm** (marked `TODO` in `content/services.ts`):
- Redesign pricing uses the website packages.
- What a maintenance plan includes.
- Native mobile apps are offered.

**Owner facts still missing:**
- Year founded.
- Opening hours.
- Google Business Profile link.
- A Malaika LinkedIn company page or Facebook page.
- Real testimonials, with permission.
- Team names, photos and roles.

**Owner tasks off the site:** www DNS, Google Business Profile, reviews, directory listings, and Search Console / Bing sitemap submission.

**Not measured:** Lighthouse mobile scores. The PageSpeed quota ran out.

## Fixed on 7 Dec 2026, second pass (not yet committed or deployed)

- **Breadcrumbs (item 7):**
  - One shared component (`components/seo/breadcrumbs.tsx`) shows a visible trail.
  - It's on every service page, the industry page, every case study (replacing "Back to Our Work") and Why Malaika.
  - Why Malaika also gained BreadcrumbList schema.
  - Tool pages and blog posts already had visible breadcrumbs, so the audit was wrong to list them.
- **Industry page:** `/industries/event-business-website-design-kenya`.
  - It's for event businesses (mobile bars, caterers, planners), with Neighborhood Cocktails as the proof.
  - It uses the service page template, prices from the website packages, and Service/FAQ/Breadcrumb schema.
  - It's linked from the footer, the website service page, the M-Pesa page, the Neighborhood Cocktails case study, the sitemap and `llms.txt`.
- **Industry pages not built:**
  - **Restaurant:** Neighborhood Cocktails is an events business, not a restaurant, so a restaurant page would overclaim.
  - **Online shops:** a page would compete with `/services/ecommerce-website-kenya`, which already targets that search with Beads World Africa.
  - **Other industries from the brief** (schools, hotels, NGOs and so on): no case studies yet.
