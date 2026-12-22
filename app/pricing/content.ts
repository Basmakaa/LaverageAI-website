/** Edit prices and sales copy here. The page renders this and nothing else. */

import { site } from "@/lib/site";

export const business = {
  name: site.name,
  email: site.email,
};

export const hero = {
  eyebrow: "For small business owners",
  title: "AI, set up around the way you already work",
  text: "I learn how you run your business and which software you use. Then I connect your tools, switch on the right skills, and train you to use them. Fixed prices, no jargon.",
};

export const contrasts = [
  {
    against: "No generic workflow templates",
    instead:
      "Every setup is tailored to your use cases and the tools you already run day to day.",
  },
  {
    against: "No handing over your accounts or customer data",
    instead:
      "You keep the keys. I never ask for passwords, and every workflow gets a practical PIPEDA privacy check.",
  },
  {
    against: "No coding or technical background required",
    instead:
      "Everything is set up and explained in plain English, so you can run and adjust it yourself.",
  },
] as const;

export const packages = [
  {
    id: "audit",
    label: "Package 1",
    title: "Workflow Audit",
    price: "$250",
    cadence: "one time",
    summary: "Find out exactly where AI will save you time before you spend more.",
    items: [
      "90-minute session on how you work today",
      "Review of the software you already use",
      "One-page plan: which tools to connect and which tasks to hand off first",
      "Estimate of hours saved each week",
      "Privacy check on the data those tasks touch",
      "Full fee credited toward any setup package",
    ],
    cta: "Start with an audit",
    featured: false,
  },
  {
    id: "starter",
    label: "Package 2 · Most popular",
    title: "Starter Setup",
    price: "$750",
    cadence: "one time",
    summary: "Audit included, then your tools connected and workflows running on your real data.",
    items: [
      "Workflow Audit included",
      "Two-hour hands-on session, in person or online",
      "Your business profile and brand voice set up",
      "Up to 6 tools connected, such as email, calendar and files",
      "2 to 3 workflows with AI agents implemented for you based on the audit",
      "Each workflow tested on your own data before I leave",
      "One-page cheat sheet for daily use",
      "Written safe-use rules and a PIPEDA privacy check",
      "14 days of support by email",
    ],
    cta: "Get started",
    featured: true,
  },
  {
    id: "full",
    label: "Package 3",
    title: "Full Business Setup",
    price: "$1,500",
    cadence: "one time",
    summary: "Your admin, money, sales and marketing tasks set up over two to three weeks.",
    items: [
      "Everything in Starter Setup",
      "Up to 15 tools connected",
      "Up to 10 workflows implemented for you",
      "One custom workflow built for a process unique to you",
      "Scheduled tasks, such as a weekly brief in your inbox",
      "Two training sessions for you and one staff member",
      "Written guide to every workflow, so nothing depends on me",
      "30 days of support by email and phone",
    ],
    cta: "Book the full setup",
    featured: false,
  },
] as const;

export const tuneUp = {
  title: "Monthly Tune-up",
  text: "A one-hour session each month: one new workflow, fixes, and anything new worth switching on. Cancel any time.",
  price: "$250",
  cadence: "a month",
  note: "Prices in Canadian dollars, before tax. Your AI subscription is billed to you directly and is not included.",
};

export const security = {
  title: "Security and privacy, included in every package",
  intro:
    "Your customer data is your responsibility under Canadian privacy law. Every setup is built so you stay in control of it.",
  cards: [
    {
      title: "You hold the keys",
      text: "You sign in to each tool yourself. I never see, store or ask for your passwords.",
    },
    {
      title: "Least access",
      text: "Each connection gets only the access its task needs. Anything you do not use stays off.",
    },
    {
      title: "PIPEDA privacy check",
      text: "A written review of what personal information each workflow touches, and what should stay out.",
    },
    {
      title: "You approve what goes out",
      text: "Emails, invoices and posts are drafted for your review. Nothing is sent or paid without your say.",
    },
    {
      title: "Safe-use rules in writing",
      text: "A one-page policy for you and your staff: what may go into AI tools and what never does.",
    },
    {
      title: "Easy to switch off",
      text: "I show you how to disconnect any tool in under a minute. Your data stays in your own accounts.",
    },
  ],
  note: "The privacy check is a practical review, not legal advice.",
};

export const steps = {
  title: "How it works",
  items: [
    {
      title: "1. We talk",
      text: "A free 20-minute call about your business and where your time goes.",
    },
    {
      title: "2. I map your work",
      text: "I look at the software you use and pick the tasks worth handing off.",
    },
    {
      title: "3. We set it up together",
      text: "You sign in, I configure, and we test each task on your real data.",
    },
    {
      title: "4. You run it",
      text: "You leave with a cheat sheet, written rules and support while it becomes habit.",
    },
  ],
};

export const contact = {
  title: "Start with a free 20-minute call",
  text: "Tell me the task that eats most of your week. I will tell you honestly whether AI can take it on.",
  line: business.email,
  disclaimer: `${business.name} is an independent service and is not affiliated with Anthropic.`,
};
