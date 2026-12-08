/** Edit prices and sales copy here. The page renders this and nothing else. */

import { site } from "@/lib/site";

export const business = {
  name: site.name,
  email: site.email,
};

export const hero = {
  eyebrow: "Corporate AI workshops",
  title: "Get your team's hours back through efficient AI enablement",
  text: "Hands-on sessions built around your team’s real tasks, tools, and roles. People leave able to use AI the same day, with clear rules for privacy and quality.",
};

export const contrasts = [
  {
    against: "No generic sessions",
    instead:
      "We study your use cases in depth and how your team already works with the tools you use.",
  },
  {
    against: "No conference-style presentations",
    instead: "Interactive, proactive sessions built around real work in the room.",
  },
  {
    against: "No coding or technical skills required",
    instead:
      "Sessions are designed for absolute beginners. Everything can be shaped and adjusted in plain English.",
  },
] as const;

export const packages = [
  {
    id: "two-hour",
    label: "Package 1",
    title: "2-Hour Workshop",
    price: "$1,000",
    cadence: "up to 9 people · one time",
    summary: "An affordable entry point for smaller teams that want practical AI skills without a full-day commitment.",
    items: [
      "Short intake call to pick one high-value workflow",
      "2-hour hands-on session, in person or online",
      "AI fluency and best practices",
      "Hands-on implementation of an AI agent or automation workflow",
      "Claude or GPT practice on your team’s real tasks",
      "Written safe-use rules for the team",
      "PIPEDA-minded guidance on what never goes into AI tools",
      "One-page cheat sheet for daily use",
      "7 days of email support after the session",
    ],
    cta: "Book a 2-hour session",
    featured: false,
  },
  {
    id: "half-day",
    label: "Package 2 · Most popular",
    title: "Half-Day Workshop",
    price: "$2,500",
    cadence: "up to 20 people · one time",
    summary: "A focused half day to get a team productive with AI on the work they already do.",
    items: [
      "Pre-workshop call to pick the highest-value tasks",
      "3.5-hour hands-on session, in person or online",
      "Role-specific Claude or GPT workflows",
      "Live practice on your team’s real examples",
      "Free Claude Max plan credits worth $150 per person",
      "Written safe-use rules for the room",
      "PIPEDA-minded guidance on what never goes into AI tools",
      "One-page cheat sheet for daily use",
      "7 days of email support after the session",
    ],
    cta: "Book a half day",
    featured: true,
  },
  {
    id: "department-enablement",
    label: "Package 3",
    title: "Department Enablement",
    price: "$9,000",
    cadence: "one department · 3 sessions of 2 hours",
    summary:
      "Three focused sessions to build AI fluency, map how the department works together, and leave with clearer workflows and what to watch for next.",
    items: [
      "3 sessions of 2 hours included",
      "Session 1: AI fluency and best practices; map roles, handoffs, and how people and teams are correlated",
      "Session 2: hands-on AI training on the department’s real workflows",
      "Session 3: review issues and problems, best practices, new workflows and automation revisions, and what to look out for in the future",
      "Identify up to 10 automation workflows across the department",
      "Department safe-use rules and a PIPEDA privacy check",
      "Leadership readout with a 30-day adoption plan",
      "30 days of email and call support",
    ],
    cta: "Plan department enablement",
    featured: false,
  },
] as const;

export const addOn = {
  title: "Follow-up sessions",
  text: "A focused follow-up after the workshop: fix what is stuck, refine a workflow, and keep adoption moving with the team.",
  price: "$400",
  cadence: "per session",
  note: "Prices in Canadian dollars, before tax. Travel outside the GTA is quoted separately. AI tool subscriptions are billed to you directly and are not included.",
};

export const security = {
  title: "Security and privacy, built into every workshop",
  intro:
    "Your organisation’s data stays under your control. Workshops are designed for Canadian privacy expectations, including PIPEDA.",
  cards: [
    {
      title: "Your accounts, your access",
      text: "People work in their own tools. We never ask for shared passwords or admin credentials.",
    },
    {
      title: "Least data in the room",
      text: "Exercises use examples that are safe to share. Sensitive customer or employee data stays out.",
    },
    {
      title: "PIPEDA privacy check",
      text: "A practical review of what personal information workshop workflows may touch, and what must stay out of AI tools.",
    },
    {
      title: "Safe-use rules for the team",
      text: "Clear written guidance: what may go into AI tools, what never does, and how to review outputs before they leave.",
    },
    {
      title: "Manager-ready handoff",
      text: "Leaders get a short brief so adoption does not depend on one enthusiastic attendee.",
    },
    {
      title: "Easy to stop",
      text: "No lock-in to our stack. Workflows live in the tools you already own.",
    },
  ],
  note: "The privacy check is a practical review, not legal advice.",
};

export const steps = {
  title: "How a corporate engagement works",
  items: [
    {
      title: "1. Discovery call",
      text: "We learn your team, tools, and the work that is eating the most time.",
    },
    {
      title: "2. Design the session",
      text: "We build the agenda around your real tasks, not a generic prompting deck.",
    },
    {
      title: "3. Run the workshop",
      text: "Hands-on practice in the room, with workflows people can use the same day.",
    },
    {
      title: "4. Make it stick",
      text: "Cheat sheets, safe-use rules, and follow-up support so the change lasts.",
    },
  ],
};

export const contact = {
  title: "Book a free discovery call",
  text: "Tell us the team and the work you want to improve. We will recommend the right package, or say honestly if a workshop is not the best next step.",
  line: business.email,
  disclaimer: `${business.name} is an independent service and is not affiliated with Anthropic.`,
};
