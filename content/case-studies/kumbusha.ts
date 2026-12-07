import type { CaseStudy } from "./types";

const media = "/work/kumbusha";

export const kumbusha: CaseStudy = {
  slug: "kumbusha",
  title: "Kumbusha",
  seoTitle: "WhatsApp Reminder Platform for Kenyan Teams",
  description:
    "How Malaika Studios built Kumbusha, a web app that reminds Kenyan managers on WhatsApp before staff birthdays and work anniversaries.",
  art: "kumbusha",
  hero: {
    pill: "Web app · WhatsApp automation",
    intro:
      "A web app that reminds managers on WhatsApp before a team member's birthday, work anniversary or probation date, so nobody at work gets forgotten.",
    tags: "Web App / WhatsApp Automation / M-Pesa Wallet / CRM",
  },
  heroMedia: {
    src: `${media}/home.webp`,
    alt: "Kumbusha home page: “No one should feel forgotten at work,” beside a team celebrating with a birthday cake.",
    device: "desktop",
    width: 1400,
    height: 656,
  },
  results: {
    items: [
      {
        value: "On WhatsApp",
        label:
          "Managers get the reminder where they already are. No new app to check.",
      },
      {
        value: "08:00 daily",
        label:
          "Every morning, Nairobi time, the system checks for upcoming dates and sends the nudges.",
      },
      {
        value: "M-Pesa",
        label: "Message credits are topped up with M-Pesa from the dashboard.",
      },
    ],
  },
  challenge: {
    eyebrow: "01 / The challenge",
    title: "BIG HEARTS.\nSHORT MEMORIES.",
    copy: "In a growing Kenyan team, birthdays and work anniversaries depend on whoever happens to remember. HR software is too heavy for most small companies, and calendar alerts get ignored.",
    keyPoints: {
      eyebrow: "What it needed",
      title: "REMEMBERING, ON AUTOPILOT.",
      items: [
        "Load the team once, then forget about it.",
        "Remind the right manager early enough to do something thoughtful.",
        "Make it easy to send a message or order a cake from a local vendor.",
        "Charge only for the messages a company actually sends.",
      ],
    },
  },
  automation: {
    eyebrow: "02 / Behind the scenes",
    title: "WHAT HAPPENS\nEVERY MORNING.",
    intro:
      "Once a company uploads its team, Kumbusha runs on its own. Here's the chain that runs each day.",
    steps: [
      {
        label: "08:00",
        title: "Dates are checked",
        copy: "A scheduled job looks for birthdays, anniversaries and other milestones coming up for every company.",
      },
      {
        label: "Queue",
        title: "Reminders are lined up",
        copy: "Each reminder goes into a queue so messages go out reliably, even when many are due at once.",
      },
      {
        label: "WhatsApp",
        title: "The manager is nudged",
        copy: "The team lead gets a WhatsApp message naming the person, the occasion and the date.",
      },
      {
        label: "Reply",
        title: "One tap to act",
        copy: "The manager replies to the message to send wishes or start a gift order with a local vendor.",
      },
      {
        label: "Wallet",
        title: "Credits are settled",
        copy: "Each message is charged to the company's wallet, and refunded automatically if it fails to send.",
      },
    ],
  },
  gallery: {
    eyebrow: "03 / The product",
    title: "ONE ENGINE,\nTWO PRODUCTS.",
    items: [
      {
        src: `${media}/dashboard.webp`,
        alt: "Kumbusha dashboard listing upcoming birthdays and work anniversaries, each with a Prepare button. Names are blurred.",
        caption: "Manager dashboard",
        device: "desktop",
        width: 1400,
        height: 698,
      },
      {
        src: `${media}/tena.webp`,
        alt: "Tena CRM home page: “Keep customers coming back,” with a client follow-up card.",
        caption: "Tena CRM",
        device: "desktop",
        width: 960,
        height: 545,
      },
      {
        src: `${media}/home.webp`,
        alt: "Kumbusha home page hero with the Get Started button.",
        caption: "Kumbusha home",
        device: "desktop",
        width: 1400,
        height: 656,
      },
    ],
  },
  services: [
    "custom-software-web-app-development",
    "mpesa-integration",
    "whatsapp-email-crm-automation",
  ],
  system: {
    eyebrow: "04 / Also in the build",
    title: "WHAT ELSE\nIT DOES.",
    items: [
      {
        icon: "▤",
        title: "Spreadsheet upload",
        copy: "Companies add their whole team from one Excel or CSV file.",
      },
      {
        icon: "✦",
        title: "Local vendors",
        copy: "Cake and gift shops can apply to join, and appear by location.",
      },
      {
        icon: "◎",
        title: "Tena CRM",
        copy: "The same engine powers Tena, a CRM for salons, spas and other appointment businesses: clients, bookings, reminders and WhatsApp broadcasts.",
      },
      {
        icon: "⌁",
        title: "Free tier",
        copy: "Teams of up to 10 start free, then move to annual plans as they grow.",
      },
    ],
  },
};
