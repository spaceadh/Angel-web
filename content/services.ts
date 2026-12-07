import { startingPrice, type OfferingKey } from "@/lib/pricing";

/**
 * `{from:<offering>}` in seoTitle, description or FAQ answers is replaced with
 * that offering's lowest price from lib/pricing.ts, so copy never goes stale.
 */
export type Service = {
  slug: string;
  title: string;
  /** Plain search phrase shown above the hero line and inside the H1. */
  heading: string;
  seoTitle: string;
  description: string;
  hero: string;
  introduction: string;
  audience: string;
  outcomes: readonly string[];
  process: readonly [string, string][];
  /** Offerings from lib/pricing.ts whose starter packages are shown. */
  pricing: readonly OfferingKey[];
  caseStudies: readonly string[];
  faqs: readonly [string, string][];
  keywords: readonly string[];
  /** Service slugs linked under "Part of the Malaika system" (2–4). */
  related?: readonly string[];
};

export const services: readonly Service[] = [
  {
    slug: "website-design-development",
    title: "Website design & development",
    heading: "Website design in Nairobi",
    seoTitle: "Website Design & Development in Nairobi, Kenya",
    description:
      "Website design and development in Nairobi for Kenyan businesses, with SEO, analytics and a WhatsApp path built in. Packages from {from:website}.",
    hero: "A website people can understand, trust and act on.",
    introduction:
      "Malaika Studios designs and builds websites that make the next step clear. We bring positioning, content, design and conversion paths into one considered digital home for your business.",
    audience:
      "We build websites for businesses in Nairobi, across Kenya and abroad: service firms, hospitality, retail and product brands, real estate and creative businesses. Whether you have no website yet or one that looks fine but brings in nothing, the goal is the same: a site that explains what you do in seconds and makes it easy to call, book, buy or message you on WhatsApp.",
    outcomes: [
      "Clear service and offer structure",
      "Responsive website design and development",
      "Search-ready technical foundations",
      "A direct path to WhatsApp or email",
    ],
    process: [
      [
        "Find the story",
        "We identify what customers need to understand before they can choose you.",
      ],
      [
        "Shape the experience",
        "We turn that story into an original, useful web journey.",
      ],
      [
        "Launch with a way forward",
        "Your website connects discovery to a real next step, not a dead end.",
      ],
    ],
    pricing: ["website"],
    caseStudies: [
      "neighborhood-cocktails",
      "beads-world-africa",
      "digitally-sly",
    ],
    faqs: [
      [
        "How much does a website cost in Kenya?",
        "Our website packages start at {from:website} for a focused site of up to four pages, with analytics and basic SEO included. Larger sites with more pages, forms and tracking are fixed packages with a delivery deadline on our pricing page, and the free estimate tool gives you a range in about two minutes.",
      ],
      [
        "How long does it take to build a website?",
        "A starter website usually takes two to four weeks once your content is ready. Larger builds with more pages or integrations take six weeks or more, depending on reviews and the systems we connect.",
      ],
      [
        "Is SEO included in your website packages?",
        "Yes. Every package includes basic SEO and analytics, so Google can read your pages and you can see where visitors come from. Higher packages add Search Console, event tracking and a stronger SEO foundation.",
      ],
      [
        "Can you build an online shop?",
        "Yes. We built Beads World Africa an e-commerce store connected to email marketing and WhatsApp outreach, so the business could sell beyond one-to-one sales.",
      ],
      [
        "Do you work with businesses outside Nairobi?",
        "Yes. We are based in Nairobi and work remotely with businesses across Kenya, East Africa and further afield.",
      ],
    ],
    keywords: [
      "web design agency Nairobi",
      "website development Kenya",
      "web design for growing businesses",
    ],
    related: [
      "website-redesign-kenya",
      "ecommerce-website-kenya",
      "event-business-website-design-kenya",
      "website-maintenance-hosting-kenya",
    ],
  },
  {
    slug: "ecommerce-website-kenya",
    title: "E-commerce website design",
    heading: "E-commerce website design in Kenya",
    seoTitle: "E-commerce Website Design in Kenya: M-Pesa & WhatsApp",
    description:
      "Online shops for Kenyan brands: product pages Google can find, WhatsApp ordering, M-Pesa payment options and instant order alerts. Packages from {from:website}.",
    hero: "An online shop that sells while you sleep.",
    introduction:
      "Malaika Studios builds online stores for Kenyan businesses that sell on Instagram and WhatsApp today. Customers browse real product pages, order in one tap, and your team gets the order already written out, with no copying from DMs.",
    audience:
      "This is for Kenyan product brands, boutiques, beauty, food and gift businesses that already sell through Instagram, WhatsApp or a physical shop and want orders without answering the same price question fifty times a day. Your customers pay the way they already pay in Kenya, and every order lands somewhere your team will see it.",
    outcomes: [
      "Product and category pages built to rank on Google",
      "One-tap ordering through WhatsApp, with the order written out",
      "M-Pesa payment options: Till, Paybill or prompt on the customer's phone",
      "Instant order alerts and customer records for follow-up",
    ],
    process: [
      [
        "Map how you sell today",
        "We look at your DMs, best sellers and delivery areas to see what customers ask before they buy.",
      ],
      [
        "Build the store around it",
        "Products, prices, delivery and payment are answered on the page, so fewer orders stall in chat.",
      ],
      [
        "Connect what happens after",
        "Orders, alerts, customer records and follow-up emails run without someone copying them by hand.",
      ],
    ],
    pricing: ["website"],
    caseStudies: ["beads-world-africa"],
    faqs: [
      [
        "How much does an e-commerce website cost in Kenya?",
        "Our website packages start at {from:website}. A shop with a product catalogue, ordering and payment options usually sits in the middle packages, depending on the number of products and the systems it connects to. Every package has a fixed price and delivery deadline on our pricing page, and the free estimate tool gives you a range in about two minutes.",
      ],
      [
        "Can customers pay with M-Pesa?",
        "Yes. Depending on your volume we show your Till or Paybill number with clear steps, or connect Safaricom's M-Pesa API so the payment prompt appears on the customer's phone and the order is marked paid. We help you choose the option that fits how many orders you handle.",
      ],
      [
        "Can orders come to WhatsApp instead of a checkout?",
        "Yes. Many Kenyan buyers still want to confirm on WhatsApp. We built Beads World Africa a store where tapping Order opens WhatsApp with the full order already typed out, while the order is saved and the team gets an email alert.",
      ],
      [
        "Do I need Shopify or WooCommerce?",
        "Not necessarily. We recommend a platform after looking at your products, team and budget. Some shops are best on a hosted platform with monthly fees, others on a custom build with no per-sale fees. We explain the trade-off before you commit.",
      ],
      [
        "Will my products show on Google?",
        "Every product gets its own page with a clear title, description, price and photos that Google can read, plus Search Console set up so you can see which products people search for.",
      ],
    ],
    keywords: [
      "ecommerce website Kenya",
      "online shop website Nairobi",
      "M-Pesa checkout website",
      "WhatsApp ordering website",
    ],
    related: [
      "mpesa-integration",
      "website-design-development",
      "whatsapp-email-crm-automation",
    ],
  },
  {
    slug: "brand-identity-digital-design",
    title: "Brand identity & digital design",
    heading: "Branding and logo design in Nairobi",
    seoTitle: "Branding & Logo Design Agency in Nairobi, Kenya",
    description:
      "Brand identity, logo and digital design in Nairobi for Kenyan businesses that want to look consistent across their website, social media and campaigns.",
    hero: "A brand that looks like it knows what it is doing.",
    introduction:
      "A good identity gives your business a recognisable way to enter a room. We clarify the visual and verbal cues that make a brand feel consistent across its website, social channels and customer touchpoints.",
    audience:
      "Branding is for businesses that have outgrown a quick logo: new ventures that want to launch looking established, and growing businesses whose website, Instagram and printed material no longer look like the same company. We design the identity and then apply it where customers actually decide.",
    outcomes: [
      "Brand positioning and visual direction",
      "Identity systems for digital use",
      "Website and campaign design",
      "Content direction that stays recognisable",
    ],
    process: [
      [
        "Get specific",
        "We identify the character, customer and category your brand needs to meet.",
      ],
      [
        "Build the system",
        "We create a flexible visual language rather than a logo left to fend for itself.",
      ],
      [
        "Put it to work",
        "We apply it where customers actually make decisions.",
      ],
    ],
    pricing: [],
    caseStudies: ["neighborhood-cocktails"],
    faqs: [
      [
        "What is included in a brand identity?",
        "Brand positioning and visual direction, an identity system built for digital use, and the design of the places it appears first, such as your website and campaigns. You get a consistent look across channels, not just a logo file.",
      ],
      [
        "Do you only design logos?",
        "We design logos as part of a wider identity system. A logo on its own rarely fixes a brand that looks different on every channel, so we build the colours, type and rules that keep it consistent.",
      ],
      [
        "How much does branding cost in Kenya?",
        "Branding is quoted per project, because a refresh of an existing brand and a new identity are very different jobs. Message us on WhatsApp with what you have today and we will reply with a quote.",
      ],
      [
        "Can you refresh an existing brand?",
        "Yes. We can sharpen an existing look or work within brand guidelines you already have, and carry it consistently into your website, social media and emails.",
      ],
      [
        "Do you work with businesses outside Nairobi?",
        "Yes. We are based in Nairobi and work remotely with businesses across Kenya, East Africa and further afield.",
      ],
    ],
    keywords: [
      "branding agency Nairobi",
      "brand identity design Kenya",
      "digital design studio Africa",
    ],
    related: [
      "website-design-development",
      "website-redesign-kenya",
      "digital-growth-strategy-analytics",
    ],
  },
  {
    slug: "whatsapp-email-crm-automation",
    title: "WhatsApp, email & CRM automation",
    heading: "WhatsApp automation and CRM setup in Kenya",
    seoTitle: "WhatsApp Business Automation & CRM Setup in Kenya",
    description:
      "WhatsApp Business automation, email marketing and CRM setup for Kenyan businesses: instant replies, lead follow-up and broadcasts. Packages from {from:email}.",
    hero: "Less chasing. Better follow-through.",
    introduction:
      "When someone is ready to ask, buy or book, the handoff should feel easy. We connect WhatsApp, email, lead capture and CRM workflows so customer interest has somewhere useful to go.",
    audience:
      "This is for Kenyan businesses whose customers already message them on WhatsApp, but where enquiries get missed, replies come late or nobody follows up. We set up the replies, lead capture, email and customer records so every enquiry is answered and tracked, without your team living on one phone.",
    outcomes: [
      "WhatsApp lead journeys",
      "Email campaigns and follow-up",
      "CRM and lead-capture workflows",
      "Connected automations that reduce manual work",
    ],
    process: [
      [
        "Map the handoff",
        "We find the moments where interest is currently getting lost.",
      ],
      [
        "Connect the tools",
        "We design the practical flow between conversations, records and follow-up.",
      ],
      [
        "Make it usable",
        "Your team gets a system that supports the customer without becoming another chore.",
      ],
    ],
    pricing: ["email", "growth"],
    caseStudies: ["kumbusha", "beads-world-africa", "neighborhood-cocktails"],
    faqs: [
      [
        "What can be automated on WhatsApp?",
        "Instant first replies, questions that qualify a lead, routing enquiries to the right person, reminders and follow-ups, and broadcasts to customers who have opted in. Your team still handles the conversations that need a person.",
      ],
      [
        "Do I need the WhatsApp Business app or the WhatsApp Business API?",
        "The free WhatsApp Business app works for a small team answering by hand. Automation, several team members and connections to a CRM need the WhatsApp Business API, which runs through a Meta-approved provider, and Meta charges per message for some message types. We help you choose and set up the right one.",
      ],
      [
        "How much does WhatsApp and email automation cost?",
        "Email and automation packages start at {from:email}, and lead and WhatsApp flow packages start at {from:growth}. WhatsApp API message fees are paid to Meta separately and depend on how many messages you send.",
      ],
      [
        "Which tools do you use?",
        "We usually use Brevo for email marketing and contact records, connected to WhatsApp and your website forms. If you already pay for a CRM or email tool, we work with it rather than replace it.",
      ],
      [
        "Do I need a website first?",
        "No. WhatsApp and email flows can start from Instagram, ads or a simple link. A website helps, because it gives you somewhere to capture leads and measure what works.",
      ],
    ],
    keywords: [
      "WhatsApp automation Kenya",
      "CRM setup Nairobi",
      "email marketing automation Kenya",
    ],
    related: [
      "custom-software-web-app-development",
      "ecommerce-website-kenya",
      "digital-growth-strategy-analytics",
    ],
  },
  {
    slug: "digital-growth-strategy-analytics",
    title: "Digital growth strategy & analytics",
    heading: "SEO and digital marketing strategy in Nairobi",
    seoTitle: "SEO & Digital Marketing Strategy in Nairobi, Kenya",
    description:
      "SEO, Google Business Profile, analytics and digital marketing strategy for businesses in Nairobi and across Kenya. Packages from {from:seo}.",
    hero: "Know what is working. Then make it work harder.",
    introduction:
      "Growth is not more activity for its own sake. We use useful measurement, campaigns and conversion improvements to help your business learn from the attention it is already earning.",
    audience:
      "This is for businesses that post, advertise or run a website but cannot say which of it brings in customers. We set up the measurement, improve how you show up on Google, and turn what we learn into a short list of changes worth making.",
    outcomes: [
      "Conversion and customer-journey review",
      "Analytics and campaign measurement",
      "Search and paid-media foundations",
      "Prioritised growth experiments",
    ],
    process: [
      [
        "Set the signal",
        "We agree on the actions that represent real business interest.",
      ],
      [
        "Read the pattern",
        "We identify where people arrive, hesitate and act.",
      ],
      [
        "Improve with intent",
        "We turn those lessons into focused next steps rather than vanity reporting.",
      ],
    ],
    pricing: ["seo", "growth"],
    caseStudies: ["neighborhood-cocktails", "beads-world-africa"],
    faqs: [
      [
        "Do you offer SEO services in Kenya?",
        "Yes. SEO packages start at {from:seo} and cover a technical check with fixes, Search Console, titles and descriptions for your key pages, and your Google Business Profile. Local SEO adds keyword research, more pages and directory listings so you show up in Maps and nearby searches.",
      ],
      [
        "How long does SEO take to show results?",
        "Technical fixes and a complete Google Business Profile can help within weeks, but ranking for competitive searches usually takes several months of steady work. Tracking set up on day one shows you what is changing along the way.",
      ],
      [
        "Do you run ads?",
        "Yes. We set up the tracking that ads depend on, such as Google Analytics and the Meta Pixel, and plan and manage campaigns so you can see which ones bring in enquiries.",
      ],
      [
        "What does digital growth strategy include?",
        "A review of how customers find and contact you, analytics and conversion tracking, search and paid-media foundations, and a prioritised list of experiments. You get decisions, not a long report.",
      ],
      [
        "What do I need to get started?",
        "Access to any Google Analytics, Search Console, Business Profile or ad accounts you already have. If you have none, setting them up is part of the first package.",
      ],
    ],
    keywords: [
      "digital marketing strategy Nairobi",
      "SEO services Kenya",
      "growth marketing agency Nairobi",
    ],
    related: [
      "website-design-development",
      "website-redesign-kenya",
      "whatsapp-email-crm-automation",
    ],
  },
  {
    slug: "website-redesign-kenya",
    title: "Website redesign",
    heading: "Website redesign in Kenya",
    seoTitle: "Website Redesign Services in Kenya",
    description:
      "Website redesign in Kenya for businesses whose site looks dated or brings in nothing. We rebuild it, keep your Google rankings with redirects, and add WhatsApp.",
    hero: "Keep what works. Rebuild the rest.",
    introduction:
      "A website redesign replaces a slow, dated or confusing site with one that explains what you do and gets people to call, book, buy or message you. We start from what your current site already does well, so you don't lose the visitors and Google rankings you have.",
    audience:
      "A redesign is for businesses that already have a website but are embarrassed to share it, can't update it themselves, or get visits and no enquiries. It also fits companies that have changed what they sell and whose site still describes the old business.",
    outcomes: [
      "A review of your current site, search traffic and enquiries",
      "New design and structure built around what customers ask",
      "Old pages redirected so links and rankings carry over",
      "Analytics and a direct path to WhatsApp or email",
    ],
    process: [
      [
        "Review what you have",
        "We look at your pages, what people search to find you and where enquiries come from, and decide what to keep.",
      ],
      [
        "Rebuild",
        "We redesign the structure and pages around what customers need to know before they contact you.",
      ],
      [
        "Move over safely",
        "Every old address that matters redirects to its new page, and we check Search Console after launch.",
      ],
    ],
    // TODO: owner to confirm redesigns use the website package prices.
    pricing: ["website"],
    caseStudies: [],
    faqs: [
      [
        "How much does a website redesign cost in Kenya?",
        "A redesign is priced like a new website, because the site is rebuilt. Packages start at {from:website}, depending on the number of pages and what it connects to. The free estimate tool gives you a range in about two minutes.",
      ],
      [
        "Will a redesign hurt my Google rankings?",
        "It can if old page addresses stop working. We list the pages that get visits or links and redirect each one to its new page, so search engines and old links follow the move.",
      ],
      [
        "When should I redesign my website?",
        "When it looks wrong on phones, you can't update it, it's slow, or it gets visitors but no calls or messages. If customers ask questions your site should already answer, it's time.",
      ],
      [
        "Can you keep my domain and email?",
        "Yes. Your domain and business email stay as they are. We only change where the website is hosted if that helps, and we plan the switch so the site doesn't go down.",
      ],
      [
        "Can I update the new site myself?",
        "Yes. If you need to change text, prices or photos often, we set up a simple way for you to edit them without touching code.",
      ],
    ],
    keywords: [
      "website redesign Kenya",
      "revamp website Nairobi",
      "website makeover Kenya",
    ],
    related: [
      "website-design-development",
      "website-maintenance-hosting-kenya",
      "digital-growth-strategy-analytics",
    ],
  },
  {
    slug: "mpesa-integration",
    title: "M-Pesa integration",
    heading: "M-Pesa integration for websites",
    seoTitle: "M-Pesa Integration for Websites: STK Push & Daraja",
    description:
      "M-Pesa integration for Kenyan websites and apps: STK Push prompts via Safaricom's Daraja API, Till and Paybill checkouts, and automatic payment confirmation.",
    hero: "Get paid where your customers already pay.",
    introduction:
      "M-Pesa integration lets customers pay on your website or app from their phone. With STK Push, the customer types their number, gets a prompt on their phone, enters their PIN, and your system records the payment automatically.",
    audience:
      "It's for Kenyan online shops, booking sites, schools, membership and subscription businesses, and web apps that take payments, from first-time sellers to teams tired of checking M-Pesa messages by hand.",
    outcomes: [
      "STK Push payment prompts using Safaricom's Daraja API",
      "Till or Paybill details at checkout for simple sites",
      "Automatic confirmation of each payment in your system",
      "Receipts, order updates or wallet top-ups after payment",
    ],
    process: [
      [
        "Choose the setup",
        "We check whether you have a Till or Paybill and pick the simplest way to take payment for what you sell.",
      ],
      [
        "Build and test",
        "We connect Daraja, test payments in Safaricom's sandbox, and handle failed, cancelled and duplicate payments.",
      ],
      [
        "Go live",
        "We help you through Safaricom's go-live approval and watch the first real payments.",
      ],
    ],
    pricing: [],
    caseStudies: ["kumbusha"],
    faqs: [
      [
        "How do I add M-Pesa payments to my website?",
        "The simplest way is to show your Till or Paybill number at checkout. For automatic payments, we connect Safaricom's Daraja API so customers get an STK Push prompt on their phone and your site confirms the payment by itself.",
      ],
      [
        "What do I need for M-Pesa STK Push?",
        "A registered Till or Paybill in your business name, an account on Safaricom's Daraja developer portal, and Safaricom's approval to go live. We help with the developer side and the go-live request.",
      ],
      [
        "How much does M-Pesa integration cost?",
        "It's quoted per project, because a checkout on an existing site and payments inside a new app are different jobs. Safaricom also charges its own transaction fees, which our M-Pesa charges calculator shows.",
      ],
      [
        "Have you built M-Pesa payments before?",
        "Yes. Kumbusha, a web app we built, lets companies top up their message credits with an M-Pesa STK Push prompt from the dashboard, and credits their wallet when the payment is confirmed.",
      ],
      [
        "Can you add M-Pesa to a WordPress or Shopify site?",
        "Often, yes, through a plugin or app plus your Daraja details. We'll tell you after looking at your site whether a plugin is enough or a custom connection is better.",
      ],
    ],
    keywords: [
      "M-Pesa integration website",
      "Daraja API integration Kenya",
      "STK push integration",
      "Lipa na M-Pesa website",
    ],
    related: [
      "ecommerce-website-kenya",
      "custom-software-web-app-development",
      "website-design-development",
    ],
  },
  {
    slug: "website-maintenance-hosting-kenya",
    title: "Website maintenance & hosting",
    heading: "Website maintenance and hosting in Kenya",
    seoTitle: "Website Maintenance & Hosting in Kenya",
    description:
      "Website maintenance and hosting in Kenya: security updates, backups, small content changes and domain renewals handled, so your site stays up and current.",
    hero: "Your website, looked after.",
    introduction:
      "Website maintenance means someone keeps your site secure, online and up to date after launch. We handle the updates, hosting and small changes, so you don't find out from a customer that your site is down or out of date.",
    audience:
      "It's for businesses that rely on their website for enquiries or sales but don't have anyone in-house to look after it, including sites we didn't build.",
    // TODO: owner to confirm exactly what each care plan includes.
    outcomes: [
      "Hosting set up and looked after",
      "Security updates applied when they're released",
      "Backups and domain renewals kept on track",
      "Small text, price and photo changes each month",
    ],
    process: [
      [
        "Check the site",
        "We review where your site is hosted, what it runs on and what's out of date.",
      ],
      [
        "Fix and secure",
        "We apply missing updates, set up backups and make sure the domain and certificate won't lapse.",
      ],
      [
        "Look after it",
        "Each month we keep it updated and make the small changes you send us.",
      ],
    ],
    pricing: [],
    caseStudies: [],
    faqs: [
      [
        "What does website maintenance include?",
        "Hosting, security updates, backups, domain and certificate renewals, and small content changes. The aim is that your site stays online, safe and accurate without you thinking about it.",
      ],
      [
        "How much does website maintenance cost in Kenya?",
        "It depends on the size of the site and how often it changes, so we quote a monthly amount after looking at it. Message us on WhatsApp with your website address.",
      ],
      [
        "Can you maintain a website you didn't build?",
        "Yes. We review it first so we know what it runs on and what needs fixing before we take it on.",
      ],
      [
        "Where will my website be hosted?",
        "On reliable cloud hosting that suits how your site is built. We keep your domain in your own name so you always control it.",
      ],
      [
        "What happens if my site goes down?",
        "Message us on WhatsApp and we'll investigate and get it back up as quickly as possible.",
      ],
    ],
    keywords: [
      "website maintenance Kenya",
      "web hosting Kenya",
      "website support Nairobi",
    ],
    related: [
      "website-redesign-kenya",
      "website-design-development",
      "digital-growth-strategy-analytics",
    ],
  },
  {
    slug: "custom-software-web-app-development",
    title: "Custom software & web apps",
    heading: "Custom software development in Kenya",
    seoTitle: "Custom Software & Web App Development in Kenya",
    description:
      "Custom software and web app development in Kenya: dashboards, CRMs, booking systems and SaaS products with WhatsApp messaging and M-Pesa payments built in.",
    hero: "Software shaped around how you work.",
    introduction:
      "Custom software is a system built for your business instead of bending your work around an off-the-shelf tool. We build web apps that run in the browser and on phones: dashboards, client records, bookings, reminders and payments.",
    audience:
      "It's for Kenyan businesses running on spreadsheets and WhatsApp groups, founders with a product idea who need a working first version, and teams whose tools don't talk to each other.",
    outcomes: [
      "Web apps with secure logins and roles",
      "WhatsApp, SMS and email messaging built in",
      "M-Pesa payments and wallet credits",
      "Scheduled jobs and reminders that run on their own",
    ],
    process: [
      [
        "Map the work",
        "We sit with the people who'll use it and map what happens today, step by step.",
      ],
      [
        "Build the first version",
        "We build the smallest version that does the job end to end, then put it in front of real users.",
      ],
      [
        "Grow it",
        "We add what users ask for, in small releases you can see and test.",
      ],
    ],
    pricing: [],
    caseStudies: ["kumbusha"],
    faqs: [
      [
        "How much does custom software cost in Kenya?",
        "It's quoted per project after we map what it needs to do. A focused first version costs far less than a full system, which is why we usually start there.",
      ],
      [
        "What have you built?",
        "Kumbusha, a web app that reminds managers on WhatsApp before staff birthdays and work anniversaries, with M-Pesa wallet top-ups. Tena, a client and booking CRM, runs on the same engine.",
      ],
      [
        "Do you build mobile apps?",
        // TODO: owner to confirm native mobile app development is offered.
        "Yes. Most of our apps are web apps that work on any phone and can be installed on the home screen, which is faster and cheaper to build. When an app needs to be in the Play Store or App Store, we plan for that from the start.",
      ],
      [
        "Custom software or an off-the-shelf tool?",
        "If an existing tool does 90% of what you need, use it. Custom software makes sense when your process is what sets you apart, or when you're paying for several tools that don't connect.",
      ],
      [
        "Who owns the code?",
        "You do, once the project is paid for. We agree hosting and support in writing so you're never locked in.",
      ],
    ],
    keywords: [
      "software development company Kenya",
      "custom software Nairobi",
      "web app development Kenya",
      "CRM development Kenya",
    ],
    related: [
      "mpesa-integration",
      "whatsapp-email-crm-automation",
      "website-design-development",
    ],
  },
];

export function fillPrices(text: string) {
  return text.replace(/\{from:(\w+)\}/g, (_, key: OfferingKey) =>
    startingPrice(key),
  );
}

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
