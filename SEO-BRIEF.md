# SEO Brief for Claude Code

> **How to use this file:** Put it in the root of the website project and tell Claude Code:
> *"Read SEO-BRIEF.md, fill in what you can from the codebase, ask me about anything still marked TODO, then work through the task list in Section 10 in order."*

---

## 0. Business facts (fill these in first)

Claude Code: look in the codebase for these values first. Ask the owner about anything you can't find. **Never invent them.**

| Field | Value |
|---|---|
| Company name | Malaika Studios (`lib/site.ts`) |
| Domain | https://malaikastudios.co.ke |
| Physical address (street, area, city) | TODO: only "Nairobi, Kenya" in the code. Owner to confirm a street/area, or that the business is service-area only |
| Phone / WhatsApp | +254 745 474 586 |
| Email | malaikastudios@rotsi.co.ke (the playbook suggests moving to hello@malaikastudios.co.ke) |
| Opening hours | TODO (`site.openingHours` is empty) |
| Year founded | TODO |
| Google Business Profile URL | TODO (`site.googleBusinessUrl` is empty) |
| Social profiles (LinkedIn, Facebook, Instagram, X, GitHub) | Instagram: instagram.com/malaikastudios.ke. X: x.com/rotsilabs (Rotsi). LinkedIn: Alvin's personal profile. TODO: is there a Malaika LinkedIn company page or Facebook page? |
| Core services | Website design & development, e-commerce websites, brand identity & digital design, WhatsApp/email/CRM automation, SEO & digital growth (`content/services.ts`). TODO: confirm whether custom software, mobile apps, WordPress, hosting/maintenance and M-Pesa integration are sold as services |
| Industries served | From case studies: hospitality/events (Neighborhood Cocktails), e-commerce/jewellery (Beads World Africa), creative/content studio (Digitally Sly), HR SaaS (Kumbusha). TODO: others |
| Areas served | Nairobi, Kenya, East Africa, Worldwide (`site.serviceAreas`) |
| Price range / starting prices | Published in USD with KSh at the day's rate: every service from USD 250, Bespoke from USD 2,500 (`lib/pricing.ts`) |
| Real client projects for case studies | Neighborhood Cocktails, Beads World Africa, Digitally Sly (in development), Kumbusha. TODO: permission and live links for Somafix, Bewama, Imara Tools, Kairi Travels |
| Real reviews / testimonials | TODO: none on the site |

**NAP rule:** Name, Address, and Phone must be written exactly the same everywhere: footer, contact page, schema, Google Business Profile, and directories.

---

## 1. Goal and who we're targeting

**Goal:** Rank on Google, and get cited in Google AI Overviews and AI Mode, for searches made by Kenyan businesses and organisations looking to **hire** someone to build a website or software. Then turn those visitors into WhatsApp messages, calls, and quote requests.

**Who searches:** SME owners, school administrators, NGO comms officers, hotel managers, startup founders, and corporate IT/marketing managers. Most of them use **mid-range Android phones on mobile data**, so speed and mobile UX are ranking factors and conversion factors.

**Search stages we target** (from closest to buying to furthest):
1. **Checking out the brand:** "[company] reviews", "[company] portfolio"
2. **Ready to hire, local:** "web design company Nairobi", "website developers near me"
3. **Looking for a specific service or industry:** "ecommerce website developer Kenya", "school website design Kenya"
4. **Comparing prices:** "how much does a website cost in Kenya"
5. **Early research:** "Wix vs custom website", "questions to ask a web developer"

---

## 2. Keyword map: one primary keyword per page

**Rules:**
- Each keyword gets **one** target page. Never point two pages at the same primary keyword, because they'll compete with each other.
- The primary keyword goes in the `<title>`, the H1, the URL slug, the first 100 words, and the meta description. Use it naturally. Don't stuff it.
- Secondary keywords and variants go in H2s, body text, image alt text, and FAQs.
- Include Kenyan spellings and local terms ("Nairobi", "Kenya", "KES"/"KSh", "M-Pesa").

### 2.1 Core pages

| Page | URL | Primary keyword | Secondary / variants |
|---|---|---|---|
| Home | `/` | web design company in Kenya | website design Nairobi, web developers Kenya, software development company Kenya |
| Web design service | `/web-design-nairobi/` | website design Nairobi | web design company Nairobi, professional website design Kenya, business website design |
| Web development | `/web-development-kenya/` | web development company Kenya | custom website development, web developers Nairobi, web application development |
| Ecommerce | `/ecommerce-website-design-kenya/` | ecommerce website design Kenya | online shop website, ecommerce website with M-Pesa, WooCommerce developer Kenya, Shopify Kenya |
| Custom software | `/software-development-kenya/` | software development company Kenya | custom software Nairobi, ERP / CRM / POS development, system development Kenya |
| Mobile apps | `/mobile-app-development-kenya/` | mobile app development Kenya | app developers Nairobi, Android app development, Flutter developers Kenya |
| SEO service (if offered) | `/seo-services-kenya/` | SEO services Kenya | SEO company Nairobi, Google ranking, local SEO |
| Website redesign | `/website-redesign/` | website redesign Kenya | revamp website, website makeover, migrate website |
| Maintenance / hosting | `/website-maintenance-kenya/` | website maintenance Kenya | website support, web hosting Kenya, website security |
| WordPress | `/wordpress-developer-kenya/` | WordPress developer Kenya | WordPress website design Nairobi, WordPress expert |
| M-Pesa integration | `/mpesa-integration/` | M-Pesa integration website | Daraja API integration, Lipa na M-Pesa website, STK push integration |
| Pricing | `/website-design-cost-kenya/` | website design cost in Kenya | how much does a website cost in Kenya, website price Kenya, website packages Kenya |
| Portfolio | `/portfolio/` | web design portfolio Kenya | our work, website examples Kenya |
| About | `/about/` | (brand) | who we are, team, experience |
| Contact | `/contact/` | (brand) + contact | get a quote, location, WhatsApp |

### 2.2 Industry landing pages (high intent, low competition)

Create one page for each industry the owner **really serves**, with a real case study on each. Skip any industry where they have no real work to show.

| URL | Primary keyword |
|---|---|
| `/school-website-design-kenya/` | school website design Kenya |
| `/hotel-website-design-kenya/` | hotel website design Kenya |
| `/ngo-website-design-kenya/` | NGO website design Kenya |
| `/real-estate-website-design-kenya/` | real estate website design Kenya |
| `/church-website-design-kenya/` | church website design Kenya |
| `/law-firm-website-design-kenya/` | law firm website design Kenya |
| `/hospital-clinic-website-design-kenya/` | clinic / hospital website design Kenya |
| `/sacco-website-design-kenya/` | SACCO website design Kenya |
| `/tour-company-website-design-kenya/` | tour company website design Kenya |
| `/restaurant-website-design-kenya/` | restaurant website design Kenya |

### 2.3 Location pages (only where they're real)

Create a page for a town **only if** the company actually serves clients there and has something specific to say: clients in that town, local examples, travel or meeting arrangements. Thin "city-swap" pages (the same text with the town name changed) are treated as spam. Candidates: Mombasa, Kisumu, Nakuru, Eldoret, Thika. Nairobi neighbourhoods (Westlands, CBD, Kilimani, Upper Hill) usually belong on the contact page and in the Google Business Profile, not on separate pages.

### 2.4 Blog / guides (informational, early research)

These win AI Overview citations and links, and feed internal links to the service pages.

| Article | Target query | Links to |
|---|---|---|
| How much does a website cost in Kenya? (updated yearly, with real KES ranges) | how much does a website cost in Kenya | Pricing, Web design |
| How much does an ecommerce website cost in Kenya? | ecommerce website price Kenya | Ecommerce |
| How to add M-Pesa payments to your website (STK Push explained) | how to integrate M-Pesa on website | M-Pesa integration |
| Wix vs WordPress vs custom website: which is best for a Kenyan business? | wix vs wordpress vs custom website | Web design, WordPress |
| 15 questions to ask before hiring a web developer in Kenya | questions to ask a web developer | Home, Contact |
| How long does it take to build a website? | how long does it take to build a website | Web design |
| Domain and hosting in Kenya explained (.co.ke vs .com, KeNIC, costs) | how to get a .co.ke domain | Maintenance/hosting |
| What every school website needs (fees, admissions, portals) | school website features | School page |
| Website redesign checklist: signs your site is costing you clients | when to redesign a website | Redesign |
| How to get your business on Google Maps in Kenya | how to list business on Google Maps Kenya | SEO services |
| Kenya Data Protection Act: what your website needs (privacy policy, cookies, forms) | data protection act website requirements Kenya | Web development |
| Custom software vs off-the-shelf: a guide for Kenyan SMEs | custom software vs off the shelf | Software dev |

---

## 3. On-page rules (apply to every page)

**Title tag**
- 50–60 characters. Primary keyword near the start, brand at the end.
- Pattern: `Website Design in Nairobi | Custom, Fast & Mobile-First – Brand`
- Unique on every page.

**Meta description**
- 140–160 characters. Include the primary keyword, a concrete benefit or proof, and a call to action.
- Example: `Professional website design in Nairobi for SMEs, schools & NGOs. Mobile-first, M-Pesa ready, delivered in 3–6 weeks. Get a free quote on WhatsApp.`
- Only claim things that are true for this business.

**Headings**
- Exactly one `<h1>` per page, containing the primary keyword.
- Use a logical H2/H3 hierarchy. Never skip levels for styling. Use CSS for that.
- Write H2s as the questions buyers actually ask ("How much does a website cost?", "How long does it take?", "Do you integrate M-Pesa?").

**Answer first (important for AI Overviews)**
- Under every H2, the first 1–2 sentences must answer the heading directly and on their own. Detail comes after.
- The first screen of each service page must say clearly: **what** the service is, **who** it's for, **where** you offer it, **roughly what it costs**, and **what to do next**.

**Content depth for service pages** (aim for 800–1,500 useful words, not padding)
1. A hero with the H1, a one-line value proposition, and the main CTA (WhatsApp + quote form)
2. Who it's for / problems it solves
3. What's included (deliverables list)
4. Process / timeline (numbered steps)
5. Pricing or price ranges in KES, plus what changes the price
6. Relevant case studies / portfolio items with real results
7. Technologies used
8. Real testimonials
9. FAQ (5–8 questions) with FAQPage schema
10. A final CTA

**URLs**
- Lowercase, hyphens, short, keyword-bearing. No dates or IDs in service URLs.
- When you change an existing URL, add a **301 redirect** from the old one. Never leave 404s.

**Internal linking**
- Every service page links to 2–4 related services, the pricing page, and relevant case studies.
- Every blog post links to at least one service page using descriptive anchor text (never "click here").
- The homepage links to every core service page.
- Add breadcrumbs on all inner pages.
- No orphan pages: every indexable page must be reachable by at least one internal link.

**Images**
- Descriptive file names (`school-website-design-nairobi-example.webp`, not `IMG_2034.jpg`).
- Meaningful `alt` text describing the image. Include a keyword only where it fits naturally.
- Serve WebP/AVIF with explicit `width`/`height`. Lazy-load below-the-fold images. Never lazy-load the hero/LCP image (give it `fetchpriority="high"`).

**E-E-A-T / trust signals** (Experience, Expertise, Authoritativeness, Trustworthiness)
- Real team page with names, roles, photos, and LinkedIn links.
- Author name and bio on every blog post, plus a "last updated" date.
- Real case studies with client name (with permission), the challenge, the solution, a measurable result, and a link to the live site.
- Show registration details if available (e.g. company registration, KRA PIN on invoices only, memberships, certifications).
- Clear privacy policy that follows the Kenya Data Protection Act 2019, and terms of service.

---

## 4. Technical SEO checklist

Claude Code: audit the codebase against every item and fix what's missing.

**Crawling & indexing**
- [ ] `robots.txt` exists, allows crawling of public pages, blocks admin/staging/search-result pages, and references the sitemap.
- [ ] `sitemap.xml` is generated automatically, lists only canonical, indexable, 200-status URLs, and includes `<lastmod>`.
- [ ] Every page has a self-referencing `<link rel="canonical">` with the absolute HTTPS URL.
- [ ] One preferred host (choose either www or non-www). The other 301-redirects to it. HTTP redirects to HTTPS.
- [ ] Trailing-slash behaviour is consistent, and the other variant redirects.
- [ ] Staging/preview environments are `noindex` (or password-protected).
- [ ] Thank-you pages, internal search results, and tag archives with thin content are `noindex`.
- [ ] Custom 404 page returns a real 404 status and links to key pages.
- [ ] No broken internal links. No redirect chains (A→B→C should be A→C).

**Rendering**
- [ ] Main content, headings, links, and meta tags are in the server-rendered HTML, not injected only by client-side JavaScript. If this is a React/Vue SPA, use SSR or static generation (Next.js, Nuxt, Astro, etc.) or prerendering.
- [ ] Navigation uses real `<a href>` links.

**Performance / Core Web Vitals** (test on a throttled mid-range Android profile, because that's the real Kenyan visitor)
- [ ] LCP < 2.5s, INP < 200ms, CLS < 0.1 on mobile.
- [ ] Compress and resize images. Use modern formats and `srcset`/`sizes`.
- [ ] Fonts: self-host, `font-display: swap`, subset, preload only the 1–2 critical files.
- [ ] Minimise and defer JavaScript. Remove unused libraries. Load third-party scripts (chat widgets, analytics, pixels) with `defer`/after interaction.
- [ ] Load the WhatsApp chat widget lazily, or use a plain `https://wa.me/254XXXXXXXXX` link instead of a heavy widget.
- [ ] Enable Brotli/Gzip, HTTP caching headers, and a CDN (e.g. Cloudflare, which has edge locations in Nairobi and Mombasa).
- [ ] Inline critical CSS. Don't let CSS block rendering.

**Mobile & accessibility**
- [ ] Responsive layout with `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- [ ] Tap targets ≥ 44px. Body text ≥ 16px. No horizontal scrolling.
- [ ] Sufficient colour contrast, labelled form fields, keyboard navigation, and `lang="en"` (or `en-KE`) on `<html>`.

**Head tags on every page**
- [ ] Unique `<title>` and meta description
- [ ] Canonical
- [ ] Open Graph (`og:title`, `og:description`, `og:image` 1200×630, `og:url`, `og:type`) and Twitter card tags
- [ ] Favicon + apple-touch-icon
- [ ] `hreflang` only if there are real language versions (e.g. Swahili). Don't add it otherwise.

**Security**
- [ ] Valid HTTPS everywhere, no mixed content.
- [ ] Basic security headers (HSTS, X-Content-Type-Options, Referrer-Policy).
- [ ] Spam protection on forms (honeypot or Turnstile/reCAPTCHA).

---

## 5. Structured data (JSON-LD)

Add JSON-LD in `<script type="application/ld+json">`. Use **only real data**. Validate with Google's Rich Results Test and validator.schema.org.

### 5.1 Site-wide: Organization / LocalBusiness (homepage, or in the layout)

```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://EXAMPLE.co.ke/#business",
  "name": "TODO Company Name",
  "url": "https://EXAMPLE.co.ke/",
  "logo": "https://EXAMPLE.co.ke/logo.png",
  "image": "https://EXAMPLE.co.ke/og-image.jpg",
  "description": "Web design and software development company in Nairobi, Kenya.",
  "telephone": "+2547XXXXXXXX",
  "email": "hello@EXAMPLE.co.ke",
  "priceRange": "KES",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "TODO",
    "addressLocality": "Nairobi",
    "addressRegion": "Nairobi County",
    "postalCode": "TODO",
    "addressCountry": "KE"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 0, "longitude": 0 },
  "areaServed": [
    { "@type": "City", "name": "Nairobi" },
    { "@type": "Country", "name": "Kenya" }
  ],
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
    "opens": "08:00",
    "closes": "17:00"
  }],
  "sameAs": [
    "https://www.linkedin.com/company/TODO",
    "https://www.facebook.com/TODO",
    "https://www.instagram.com/TODO",
    "https://g.page/TODO"
  ]
}
```

Also add a `WebSite` object on the homepage with `name` and `url`.

### 5.2 Service pages: Service

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Ecommerce website design",
  "name": "Ecommerce Website Design in Kenya",
  "provider": { "@id": "https://EXAMPLE.co.ke/#business" },
  "areaServed": { "@type": "Country", "name": "Kenya" },
  "url": "https://EXAMPLE.co.ke/ecommerce-website-design-kenya/",
  "offers": {
    "@type": "Offer",
    "priceCurrency": "KES",
    "price": "TODO_STARTING_PRICE",
    "description": "Starting price; final quote depends on scope."
  }
}
```

### 5.3 Other schema to add

- **BreadcrumbList** on every inner page.
- **FAQPage** on pages whose visible FAQ section contains the same Q&As. Never mark up questions that aren't visible on the page. (Google shows FAQ rich results less often now, but the structure still helps machines read the page.)
- **Article / BlogPosting** on blog posts with `author` (a Person with a profile URL), `datePublished`, `dateModified`, and `image`.
- **Review / AggregateRating:** only if the reviews are real, shown on the page, and collected on your own site. **Do not** mark up Google reviews you've copied. That breaks Google's guidelines.

---

## 6. Optimising for Google AI Overviews / AI Mode

Google uses the same ranking and quality systems for its AI answers as for regular search. There's no separate trick. What helps most is **clarity, structure, and real specifics**:

1. **Answer first.** Lead each section with a direct, quotable answer of 1–2 sentences.
2. **Publish real pricing.** Searches like "how much does a website cost in Kenya" get a lot of traffic, and AI answers favour pages with concrete KES ranges and an explanation of what drives cost (number of pages, ecommerce, custom features, content, integrations like M-Pesa, hosting, and maintenance).
3. **Use FAQ sections on service pages**, not just on a single FAQ page.
4. **Show process and timelines** as numbered steps ("Week 1: discovery…").
5. **Add comparison content:** tables like "Wix vs WordPress vs custom" or "freelancer vs agency".
6. **Include original details** competitors can't copy: your own project data, load-time results, conversion lifts, and local experience (M-Pesa Daraja, KRA eTIMS integration, Kenyan payment and SMS gateways, low-bandwidth design).
7. **Keep entity information consistent:** the same company facts on the site, Google Business Profile, LinkedIn, and directories.
8. **Update key pages** (especially pricing) at least yearly, and show "Last updated: <date>".

---

## 7. Conversion elements (SEO traffic is worthless without these)

- A sticky mobile CTA bar: **WhatsApp** (`https://wa.me/2547XXXXXXXX?text=Hi%2C%20I%27d%20like%20a%20website%20quote`) + **Call** (`tel:`).
- A short quote form (name, phone, business type, service, budget range in KES, message). Don't ask for more than you need.
- Trust strip near the top: client logos, number of projects, years in business, star rating (real numbers only).
- A "Get a quote" CTA at the end of every service page and blog post.
- Track conversions (see §9).

---

## 8. Off-site tasks (the owner does these; Claude Code can't)

Claude Code: list these in your final summary for the owner. Don't try to do them.

1. **Google Business Profile:** claim and verify it. Primary category "Website designer". Add secondary categories ("Software company", "Internet marketing service" if relevant), every service, the service areas, hours, photos of the team and office, and posts. **This is the biggest single lever for "near me" and Google Maps results.**
2. **Reviews:** ask every happy client for a Google review, with a direct review link. Reply to every review. Never buy reviews or post fake ones.
3. **Citations / directories** (with identical NAP): Clutch, DesignRush, GoodFirms, LinkedIn company page, Bing Places, Apple Business Connect, and Kenyan business directories (e.g. Yellow Pages Kenya, BusinessList.co.ke).
4. **Links:** credits on client sites ("Website by …" in the footer, with the client's permission), guest articles on Kenyan business/tech blogs, local tech community sponsorships or talks (meetups, iHub-style communities), and PR for notable projects.
5. **Google Search Console** + **Bing Webmaster Tools:** verify the domain and submit the sitemap.
6. **Google Analytics 4:** set up conversion events.

---

## 9. Measurement

- Install GA4 (or a lighter privacy-friendly option like Plausible/Umami if preferred). Load it in a way that doesn't hurt performance.
- Track these events: `whatsapp_click`, `phone_click`, `email_click`, `quote_form_submit`.
- Add the Search Console verification meta tag (or DNS verification) if it isn't there yet.
- Respect the Kenya Data Protection Act: disclose analytics in the privacy policy, and add a cookie notice if you use non-essential cookies.

---

## 10. Task list for Claude Code (do these in order)

1. **Audit:** inspect the framework, routing, existing pages, head/meta handling, sitemap, robots, schema, and image pipeline. Write a short `SEO-AUDIT.md` covering what exists, what's missing, and what's broken.
2. **Ask for the missing facts** in §0. Don't make up any business facts, prices, reviews, client names, or statistics.
3. **Technical fixes** (§4): canonicals, redirects, robots, sitemap, SSR/prerendering, 404, and the head-tag system (a reusable SEO component or metadata helper that gives each page unique title/description/OG tags).
4. **Performance pass** (§4): images, fonts, JS, third-party scripts. Report Lighthouse mobile scores before and after.
5. **Structured data** (§5): site-wide business schema, plus Service/Breadcrumb/FAQ/Article per page type.
6. **On-page optimisation of existing pages** (§3) using the keyword map (§2). Rewrite titles, metas, H1s, intros, and headings. Add FAQ sections.
7. **Create missing core pages** from §2.1, starting with the pricing page and the 3–4 services the owner sells most. Write real, specific copy, and mark anything that needs the owner's input as `<!-- TODO: owner to confirm -->`.
8. **Internal linking and breadcrumbs** (§3).
9. **Conversion elements** (§7) and **tracking events** (§9).
10. **Industry pages** (§2.2) only for industries with real case studies, then **blog articles** (§2.4), starting with "How much does a website cost in Kenya?".
11. **Final check:** validate the schema, test for broken links, confirm the sitemap and robots, run Lighthouse on mobile, and check that every indexable page has a unique title/meta/H1 and at least one internal link pointing to it.
12. **Summary for the owner:** what changed, before/after scores, the remaining TODOs, and the off-site tasks from §8.

---

## 11. Guardrails

- **No keyword stuffing.** Write for people first. If a sentence reads awkwardly because of a keyword, rewrite it.
- **No fabricated content:** no fake reviews, invented clients, made-up stats, or fake awards. Leave a TODO instead.
- **No doorway pages:** no near-duplicate pages that only swap a town or industry name.
- **No hidden text** and no cloaking.
- **Don't break existing URLs** without 301 redirects.
- **Don't add heavy dependencies** for SEO when a few lines of code will do.
- **Keep changes reviewable:** make small commits grouped by task, with clear messages.
