import type { Service } from "./services";

/**
 * Industry landing pages at /industries/<slug>. Same shape and template as the
 * service pages. Only add an industry with a real case study behind it.
 */
export const industries: readonly Service[] = [
  {
    slug: "event-business-website-design-kenya",
    title: "Websites for event businesses",
    heading: "Website design for event businesses in Kenya",
    seoTitle: "Event Business Website Design in Kenya",
    description:
      "Websites for Kenyan event businesses: mobile bars, caterers and planners. Clients price their event, book online and get a confirmation. From {from:website}.",
    hero: "Let clients price it and book it before they DM you.",
    introduction:
      "An event business website shows what you offer for each kind of event, lets people work out a budget, and takes booking requests, so clients arrive with a date, a guest count and a realistic budget instead of “how much?”.",
    audience:
      "It's for Kenyan event businesses that get most of their work from Instagram and WhatsApp: mobile bars, caterers, event planners, décor and equipment hire. If every enquiry starts from scratch in the DMs and people searching on Google for a wedding or corporate event can't find you, this is for you.",
    outcomes: [
      "A page for each event type you serve, such as weddings, corporate events and private parties",
      "A budget calculator that gives clients a price range on the spot",
      "A booking request form with email confirmation for the client and an alert for your team",
      "A gallery of past events and a WhatsApp button on every page",
    ],
    process: [
      [
        "List what you sell",
        "We turn your packages and price logic into event pages and a calculator clients can use themselves.",
      ],
      [
        "Build the booking path",
        "Every page leads to one booking form. Requests reach your inbox and the client gets a confirmation straight away.",
      ],
      [
        "Get found",
        "Each event page is written for what people search, like “cocktail bar for wedding Nairobi”, and set up for Google.",
      ],
    ],
    pricing: ["website"],
    caseStudies: ["neighborhood-cocktails"],
    faqs: [
      [
        "How much does a website for an event business cost in Kenya?",
        "Our website packages start at {from:website}. A site with event pages, a budget calculator and online booking may need a higher package because of the extra tools. The free estimate tool gives you a range in about two minutes.",
      ],
      [
        "Can clients get a price on the website?",
        "Yes. We built Neighborhood Cocktails a budget calculator that turns guest numbers, event length and drink styles into a price range, so clients know what to expect before they get in touch.",
      ],
      [
        "Can people book directly on the site?",
        "They send a booking request with the date, guests and setup. Your team gets the details by email, the client gets a confirmation, and you reply to finalise. Full online payment can be added with M-Pesa if you want deposits.",
      ],
      [
        "Can I update my packages and photos myself?",
        "Yes. We set up a simple editor so you can change prices, photos and menus without a developer.",
      ],
      [
        "Will my business show up on Google?",
        "Each event type gets its own page written for what people search, with the technical SEO set up. Ranking takes steady work, but without pages like these you can't be found beyond Instagram at all.",
      ],
    ],
    keywords: [
      "event company website Kenya",
      "event planner website design Nairobi",
      "catering website design Kenya",
      "mobile bar website",
    ],
    related: [
      "website-design-development",
      "whatsapp-email-crm-automation",
      "mpesa-integration",
      "digital-growth-strategy-analytics",
    ],
  },
];

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}
