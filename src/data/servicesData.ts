import {
  Bot,
  Workflow,
  Search,
  Megaphone,
  Code2,
  MonitorSmartphone,
  Clapperboard,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  slug: string;
  title: string;
  h1: string;
  tagline: string;
  description: string;
  features: string[];
  outcome: string;
  icon: LucideIcon;
  problems?: Array<{ title: string; description: string }>;
  solutions?: Array<{ title: string; description: string }>;
  useCases?: string[];
  faqs?: Array<{ question: string; answer: string }>;
  subServices?: Array<{ title: string; description: string; points: string[] }>;
}

export const services: Service[] = [
  {
    slug: "ai-systems",
    title: "AI Systems",
    h1: "AI Chatbot for Website UAE",
    tagline: "Custom AI that works like part of your team",
    description:
      "We design, build, and manage bespoke AI systems: customer-facing assistants, internal knowledge bases, lead qualification engines, and decision-support tools trained on your business and connected to the software you already use.",
    features: [
      "Custom AI assistants and chatbots",
      "Internal knowledge bases and search",
      "CRM, API, and workflow integrations",
      "Monitoring, evaluation, and continuous improvement",
    ],
    outcome: "Fewer manual enquiries, faster answers, and a system that learns as your business grows.",
    icon: Bot,
  },
  {
    slug: "automations",
    title: "Automations",
    h1: "AI Automation Agency Dubai",
    tagline: "Remove repetitive work from your week",
    description:
      "We map the manual processes holding your team back, then automate them end to end. From lead follow-up and customer onboarding to invoicing, reminders, reporting, and internal handoffs, the repetitive work runs itself.",
    features: [
      "Workflow audits and process mapping",
      "Lead capture and follow-up sequences",
      "CRM, email, calendar, and finance automation",
      "Approvals, notifications, and reporting flows",
    ],
    outcome: "Hours returned to your team every week, with fewer dropped handoffs and missed follow-ups.",
    icon: Workflow,
  },
  {
    slug: "seo-geo",
    title: "SEO & GEO",
    h1: "AI SEO Abu Dhabi",
    tagline: "Be found on Google and cited by AI search",
    description:
      "We combine technical SEO, content strategy, and Generative Engine Optimisation (GEO) so your business ranks in traditional search results and gets referenced by AI tools like ChatGPT, Perplexity, and Google AI Overviews.",
    features: [
      "Technical SEO audits and fixes",
      "Keyword research and content strategy",
      "GEO for AI search visibility",
      "Schema markup, sitemaps, and internal linking",
    ],
    outcome: "More qualified organic traffic from both search engines and AI-powered answer engines.",
    icon: Search,
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    h1: "Digital Marketing Dubai",
    tagline: "Campaigns that turn attention into revenue",
    description:
      "We plan and run paid and organic campaigns across Google, Meta, LinkedIn, and email. Every campaign is tied to a clear commercial goal, with tracking and reporting that show what is actually working.",
    features: [
      "Google, Meta, and LinkedIn advertising",
      "Email and lifecycle marketing",
      "Landing pages and conversion tracking",
      "Monthly reporting and optimisation",
    ],
    outcome: "A predictable pipeline of enquiries, with budget focused on the channels that convert.",
    icon: Megaphone,
  },
  {
    slug: "web-development",
    title: "Web Development",
    h1: "Web Development Dubai",
    tagline: "Fast, conversion-focused websites and apps",
    description:
      "We build modern, responsive websites and web applications that load quickly, rank well, and make it easy for customers to buy, book, or get in touch. From marketing sites to e-commerce and custom portals.",
    features: [
      "Marketing websites and landing pages",
      "E-commerce, booking, and payment flows",
      "CMS, headless, and custom web apps",
      "Performance, SEO, and accessibility",
    ],
    outcome: "A website that supports your growth instead of holding it back, built to be fast and easy to maintain.",
    icon: Code2,
  },
  {
    slug: "desktop-software-development",
    title: "Desktop Software Development",
    h1: "Desktop Software Development Dubai",
    tagline: "Custom tools built around how your team works",
    description:
      "We design and develop desktop applications for Windows and macOS, including internal business tools, data-heavy workflows, reporting dashboards, and offline-capable software. Built to fit your processes, not the other way around.",
    features: [
      "Windows and macOS applications",
      "Internal tools and operational software",
      "Data processing, reporting, and exports",
      "Updates, licensing, and ongoing support",
    ],
    outcome: "Software that fits your operation exactly, reduces manual data work, and scales with your team.",
    icon: MonitorSmartphone,
  },
  {
    slug: "ugc-ai-videos",
    title: "UGC AI Videos",
    h1: "UGC AI Videos for UAE Brands",
    tagline: "Creator-style clips that feel native and convert",
    description:
      "Short-form, creator-style videos for ads, launches, and social feeds. We handle the hooks, scripts, shot lists, and edits, then deliver a steady stream of clips that feel native on TikTok, Reels, and Shorts — without a studio booking or a drawn-out creator hunt.",
    features: [
      "Hook-first scripts and shot lists",
      "Talking-head, demo, and product-in-hand scenes",
      "Multiple variations per concept for testing",
      "Captions, pacing, and framing for TikTok, Reels, and Shorts",
      "Brand-safe editing with your colours, fonts, and tone",
      "Monthly content calendar and performance review",
    ],
    subServices: [
      {
        title: "UGC-style creator videos",
        description:
          "Short clips that look like a real customer or creator made them — talking to camera, holding the product, showing how it works. Built for ads, launches, and organic social feeds.",
        points: [
          "Hook-first scripts and shot lists",
          "Talking-head, demo, and product-in-hand scenes",
          "Multiple variations per concept for testing",
          "Captions, pacing, and framing for TikTok, Reels, and Shorts",
        ],
      },
      {
        title: "Product videos",
        description:
          "Studio-clean clips that show a product properly: how it looks, how it moves, and how it works. Built for product pages, marketplaces, and paid campaigns.",
        points: [
          "360° spins and turntable shots",
          "Close-up detail, texture, and finish shots",
          "Feature demos and how-to clips",
          "Square, vertical, and landscape exports for every channel",
        ],
      },
    ],
    outcome:
      "A reliable flow of on-brand video ads to test and scale, without studio costs or slow creator briefs.",
    icon: Clapperboard,
    problems: [
      {
        title: "Ad creative runs dry",
        description:
          "Campaigns stall when there is no fresh video to test. Performance slips and the team starts recycling clips that have already tired out.",
      },
      {
        title: "Studio shoots cost too much",
        description:
          "A single production day can swallow a month of ad budget, and the output is often too polished to feel native on social feeds.",
      },
      {
        title: "Creator briefs go sideways",
        description:
          "Chasing creators, sending products, and waiting on edits eats weeks. By the time clips arrive, the offer or trend has moved on.",
      },
      {
        title: "Every clip looks the same",
        description:
          "One style, one hook, one format. Without variety there is nothing to test, so the winning angle never surfaces.",
      },
    ],
    solutions: [
      {
        title: "Planned around your offers",
        description:
          "We start with the product, audience, and angle, then write hooks and shot lists that match the campaign instead of guessing.",
      },
      {
        title: "A repeatable production rhythm",
        description:
          "Monthly batches keep fresh creative coming, so your ads always have something new to test.",
      },
      {
        title: "Variety built in",
        description:
          "Each concept ships in several hooks, lengths, and formats, giving your media buyer real options to compare.",
      },
      {
        title: "Edits that fit the feed",
        description:
          "Captions, pacing, and framing are cut for vertical platforms, so the clips look native rather than repurposed.",
      },
    ],
    useCases: [
      "Paid social ads",
      "Product launches",
      "TikTok and Reels content",
      "App and service promos",
      "Seasonal campaigns",
      "Influencer-style demos",
      "Landing page hero videos",
      "Email and SMS video teasers",
    ],
    faqs: [
      {
        question: "What are UGC-style videos?",
        answer:
          "Short clips filmed in a creator style — talking to camera, holding the product, showing how it works. They look like something a customer or creator posted, which is why they tend to hold attention in feeds and ads.",
      },
      {
        question: "Do we need to send you products?",
        answer:
          "For product-in-hand scenes, yes. We can work from your existing footage and images for other concepts. The mix is agreed before production starts.",
      },
      {
        question: "How many videos do we get?",
        answer:
          "Most brands start with a monthly batch of several concepts, each delivered in multiple variations. The exact volume is set in the written scope.",
      },
      {
        question: "Which platforms do you format for?",
        answer:
          "TikTok, Instagram Reels, YouTube Shorts, and paid social placements. We also export square and landscape versions where you need them.",
      },
      {
        question: "Can you match our brand style?",
        answer:
          "Yes. We work from your fonts, colours, tone of voice, and any existing brand guidelines so the clips stay consistent.",
      },
      {
        question: "How fast can we start?",
        answer:
          "After a short brief and product handover, the first batch usually lands within a couple of weeks. Timelines are confirmed in writing before work begins.",
      },
    ],
  },
];

export const servicePageKeywords = [
  "ai seo abu dhabi",
  "ai automation agency dubai",
  "ai automation uae",
  "automation services",
  "levora ai",
  "ai chatbot for website uae",
  "ai automation services",
  "ai consultants abu dhabi",
  "ai automation cost uae",
];

export const servicesNav = services.map((service) => ({
  label: service.title,
  href: `/services#${service.slug}`,
}));
