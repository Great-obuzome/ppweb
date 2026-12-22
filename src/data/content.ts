export interface ToolItem {
  id: string;
  name: string;
  category: string;
  logoPath: string;
  source: 'official' | 'Simple Icons' | 'Iconify' | 'fallback';
  sourceUrl: string;
  brandHex?: string;
  url: string;
}

export interface PlatformItem {
  name: string;
  logo: string;
  url: string;
  caption: string;
  accessibleLabel: string;
}

export interface ClientItem {
  id: string;
  name: string;
  type: 'wordmark' | 'image';
  logoText?: string;
  logoUrl?: string;
}

export interface ServiceCapability {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  badge?: string;
  title: string;
  description: string;
  outcomes?: string[];
  capabilities?: ServiceCapability[];
  tools: string[];
  linkText?: string;
  linkUrl?: string;
}

export interface StepItem {
  step: string;
  title: string;
  description: string;
}

export interface CaseStudyItem {
  id: string;
  metric: string;
  headline: string;
  industry: string;
  description: string;
  tools: string[];
  linkText: string;
  linkUrl: string;
  isPlaceholderTodo?: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
  isPlaceholderTodo?: boolean;
}

export interface StatItem {
  value: string;
  label: string;
  isPlaceholderTodo?: boolean;
}

export interface SplitText {
  lead: string;
  accent: string;
}

export interface ContactChannel {
  name: string;
  handle: string;
  url: string;
  type: 'email' | 'whatsapp' | 'linkedin' | 'x' | 'fiverr' | 'upwork' | 'discord';
  description?: string;
  isPlaceholderTodo?: boolean;
}

export interface ContactContent {
  eyebrow: string;
  heading: SplitText | string;
  description: string;
  buttonLabel: string;
  buttonUrl: string;
  channels: ContactChannel[];
  needsOptions: string[];
}

export interface PortfolioContent {
  brand: {
    name: string;
    tagline: string;
    creator: string;
    role: string;
    location: string;
    availability: string;
    calendlyUrl: string;
    email: string;
    socials: {
      linkedin: string;
      twitter: string;
      fiverr: string;
      github?: string;
    };
  };
  navigation: {
    links: { label: string; href: string }[];
    ctaSecondary: { label: string; href: string };
    ctaPrimary: { label: string; href: string };
  };
  hero: {
    headline: SplitText | string;
    subline: string;
    ctaPrimary: { label: string; href: string };
    ctaSecondary: { label: string; href: string };
    builtWithLabel: string;
    worksWithLabel: string;
    worksWithSuffix: string;
    featuredTools: string[];
    worksWithTools: string[];
  };
  section2: {
    // Mode setting: 'platforms' (current) or 'clients'.
    // When real client logos are ready, switch mode to 'clients', add files in /public/clients, and the label will automatically change to "Working with".
    mode: 'platforms' | 'clients';
    platformsLabel: SplitText | string;
    clientsLabel: SplitText | string;
    // NOTE: Remove any platform I don't have a live profile on.
    platforms: PlatformItem[];
    clients: ClientItem[];
  };
  tools: ToolItem[];
  services: {
    eyebrow: string;
    heading: SplitText | string;
    description: string;
    allServicesLabel: string;
    allServicesUrl: string;
    items: ServiceItem[];
  };
  process: {
    eyebrow: string;
    heading: SplitText | string;
    description: string;
    buttonLabel: string;
    buttonUrl: string;
    steps: StepItem[];
  };
  caseStudies: {
    eyebrow: string;
    heading: SplitText | string;
    subheading: string;
    description?: string;
    buttonLabel?: string;
    buttonUrl?: string;
    items: CaseStudyItem[];
  };
  about: {
    eyebrow: string;
    heading: SplitText | string;
    bio: string;
    photoUrl: string;
    photoFallback: string;
    badgeText: string;
    discoveryCallText: string;
    discoveryCallUrl: string;
    stats: StatItem[];
  };
  testimonials: {
    eyebrow: string;
    heading: SplitText | string;
    description?: string;
    buttonLabel?: string;
    buttonUrl?: string;
    items: TestimonialItem[];
  };
  workPage: {
    eyebrow: string;
    heading: SplitText;
    description: string;
    buttonLabel: string;
    buttonUrl: string;
  };
  finalCta: {
    heading: SplitText | string;
    subheading: string;
    ctaPrimary: { label: string; href: string };
    emailLabel: string;
  };
  contact: ContactContent;
}

export const siteContent: PortfolioContent = {
  brand: {
    name: "UPBYNATURE",
    tagline: "AI Automation & GTM Engineering",
    creator: "Great Obuzome",
    role: "AI Automation & GTM Engineer",
    location: "London Area, United Kingdom",
    availability: "Available for retainers & projects",
    calendlyUrl: "https://calendly.com/upbynature/discovery-call", // TODO: Replace with your actual Calendly / Cal.com link
    email: "upbynature@gmail.com",
    socials: {
      linkedin: "https://www.linkedin.com/in/great-obuzome-73a71a3b5",
      twitter: "https://x.com/upbynature", // TODO: Confirm or replace with your X/Twitter URL
      fiverr: "https://fiverr.com/upbynature", // TODO: Confirm or replace with your Fiverr profile URL
    },
  },

  navigation: {
    links: [
      { label: "Home", href: "/" },
      { label: "Work", href: "/work" },
      { label: "Services", href: "/services" },
      { label: "Demo", href: "/demo" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    ctaSecondary: { label: "Book a call", href: "https://calendly.com/upbynature/discovery-call" },
    ctaPrimary: { label: "Work with me", href: "https://calendly.com/upbynature/discovery-call" },
  },

  hero: {
    headline: {
      lead: "I build the systems",
      accent: "that fill your pipeline.",
    },
    subline: "Outbound and follow-up systems that help logistics, freight and B2B teams book more calls.",
    ctaPrimary: { label: "Book a free discovery call", href: "https://calendly.com/upbynature/discovery-call" },
    ctaSecondary: { label: "See my work", href: "/work" },
    builtWithLabel: "Built with",
    worksWithLabel: "Works with your stack",
    worksWithSuffix: "+100 more integrations",
    featuredTools: ["clay", "n8n", "claude", "hubspot", "instantly"],
    worksWithTools: ["salesforce", "apollo", "smartlead", "make"],
  },

  // SECTION 2 CONFIGURATION: "platforms" (current) or "clients"
  section2: {
    mode: "platforms",
    platformsLabel: {
      lead: "Find me",
      accent: "on.",
    },
    clientsLabel: {
      lead: "Working",
      accent: "with.",
    },

    // Remove any platform I don't have a live profile on.
    platforms: [
      {
        name: "Fiverr",
        logo: "/platforms/fiverr.svg",
        url: "https://fiverr.com/upbynature", // TODO: Replace with real Fiverr profile URL
        caption: "Top services",
        accessibleLabel: "Great Obuzome on Fiverr",
      },
      {
        name: "Upwork",
        logo: "/platforms/upwork.svg",
        url: "https://www.upwork.com/freelancers/~upbynature", // TODO: Replace with real Upwork profile URL
        caption: "Hire me",
        accessibleLabel: "Great Obuzome on Upwork",
      },
      {
        name: "Discord",
        logo: "/platforms/discord.svg",
        url: "https://discord.gg/upbynature", // TODO: Replace with real Discord invite / community link
        caption: "Join the community",
        accessibleLabel: "Great Obuzome on Discord",
      },
      {
        name: "LinkedIn",
        logo: "/platforms/linkedin.svg",
        url: "https://www.linkedin.com/in/great-obuzome-73a71a3b5",
        caption: "Let's connect",
        accessibleLabel: "Great Obuzome on LinkedIn",
      },
      {
        name: "X",
        logo: "/platforms/x.svg",
        url: "https://x.com/upbynature", // TODO: Replace with real X profile URL
        caption: "Follow along",
        accessibleLabel: "Great Obuzome on X (formerly Twitter)",
      },
    ],

    // Client mode placeholder list for future use
    clients: [
      { id: "client-1", name: "Client One", type: "wordmark", logoText: "VELOCITY.AI" },
      { id: "client-2", name: "Client Two", type: "wordmark", logoText: "SCALEFORGE" },
      { id: "client-3", name: "Client Three", type: "wordmark", logoText: "CYBERPULSE" },
      { id: "client-4", name: "Client Four", type: "wordmark", logoText: "NEXUS REVENUE" },
      { id: "client-5", name: "Client Five", type: "wordmark", logoText: "GROWTHVENTURES" },
    ],
  },

  // Exactly 16 verified official tools with verified local assets
  tools: [
    {
      id: "clay",
      name: "Clay",
      category: "Enrichment & Waterfall",
      logoPath: "/logos/clay.png",
      source: "official",
      sourceUrl: "https://www.clay.com (Official Webflow Brand Asset)",
      brandHex: "#4F46E5",
      url: "https://www.clay.com",
    },
    {
      id: "n8n",
      name: "n8n",
      category: "Workflow Automation",
      logoPath: "/logos/n8n.svg",
      source: "Simple Icons",
      sourceUrl: "https://github.com/simple-icons/simple-icons/blob/develop/icons/n8n.svg",
      brandHex: "#EA4B71",
      url: "https://n8n.io",
    },
    {
      id: "hubspot",
      name: "HubSpot",
      category: "CRM & Marketing",
      logoPath: "/logos/hubspot.svg",
      source: "Simple Icons",
      sourceUrl: "https://github.com/simple-icons/simple-icons/blob/develop/icons/hubspot.svg",
      brandHex: "#FF7A59",
      url: "https://www.hubspot.com",
    },
    {
      id: "apollo",
      name: "Apollo.io",
      category: "Lead Database",
      logoPath: "/logos/apollo.svg",
      source: "official",
      sourceUrl: "https://apollo.io/icon.svg (Official Header Vector Asset)",
      brandHex: "#FFE600",
      url: "https://www.apollo.io",
    },
    {
      id: "claude",
      name: "Claude",
      category: "LLM & Reasoning Agents",
      logoPath: "/logos/claude.svg",
      source: "Simple Icons",
      sourceUrl: "https://github.com/simple-icons/simple-icons/blob/develop/icons/claude.svg",
      brandHex: "#D97757",
      url: "https://claude.ai",
    },
    {
      id: "openai",
      name: "OpenAI",
      category: "AI & Synthesis",
      logoPath: "/logos/openai.svg",
      source: "Iconify",
      sourceUrl: "https://api.iconify.design/ri/openai-fill.svg (Official Emblem)",
      brandHex: "#000000",
      url: "https://openai.com",
    },
    {
      id: "instantly",
      name: "Instantly",
      category: "Cold Outbound",
      logoPath: "/logos/instantly.png",
      source: "official",
      sourceUrl: "https://instantly.ai (Official Brand Favicon & Touch Icon)",
      brandHex: "#3B82F6",
      url: "https://instantly.ai",
    },
    {
      id: "smartlead",
      name: "Smartlead",
      category: "Email Warmup & Sending",
      logoPath: "/logos/smartlead.png",
      source: "official",
      sourceUrl: "https://www.smartlead.ai (Official 512px High-Res Brand Asset)",
      brandHex: "#6366F1",
      url: "https://www.smartlead.ai",
    },
    {
      id: "salesforce",
      name: "Salesforce",
      category: "Enterprise CRM",
      logoPath: "/logos/salesforce.svg",
      source: "Iconify",
      sourceUrl: "https://api.iconify.design/devicon/salesforce.svg (Official Cloud Vector)",
      brandHex: "#00A1E0",
      url: "https://www.salesforce.com",
    },
    {
      id: "zapier",
      name: "Zapier",
      category: "Integrations",
      logoPath: "/logos/zapier.svg",
      source: "Simple Icons",
      sourceUrl: "https://github.com/simple-icons/simple-icons/blob/develop/icons/zapier.svg",
      brandHex: "#FF4F00",
      url: "https://zapier.com",
    },
    {
      id: "make",
      name: "Make",
      category: "Visual Workflows",
      logoPath: "/logos/make.svg",
      source: "Simple Icons",
      sourceUrl: "https://github.com/simple-icons/simple-icons/blob/develop/icons/make.svg",
      brandHex: "#6D00CC",
      url: "https://www.make.com",
    },
    {
      id: "slack",
      name: "Slack",
      category: "Alerts & Pipeline Ops",
      logoPath: "/logos/slack.svg",
      source: "Iconify",
      sourceUrl: "https://api.iconify.design/devicon/slack.svg (Official 4-Color Mark)",
      brandHex: "#4A154B",
      url: "https://slack.com",
    },
    {
      id: "notion",
      name: "Notion",
      category: "Internal SOPs & Knowledge",
      logoPath: "/logos/notion.svg",
      source: "Simple Icons",
      sourceUrl: "https://github.com/simple-icons/simple-icons/blob/develop/icons/notion.svg",
      brandHex: "#000000",
      url: "https://www.notion.so",
    },
    {
      id: "google-sheets",
      name: "Google Sheets",
      category: "Staging & Sync",
      logoPath: "/logos/googlesheets.svg",
      source: "Simple Icons",
      sourceUrl: "https://github.com/simple-icons/simple-icons/blob/develop/icons/googlesheets.svg",
      brandHex: "#34A853",
      url: "https://www.google.com/sheets/about/",
    },
    {
      id: "linkedin-sales-nav",
      name: "LinkedIn Sales Navigator",
      category: "Targeting & Signals",
      logoPath: "/logos/linkedin.svg",
      source: "Iconify",
      sourceUrl: "https://api.iconify.design/devicon/linkedin.svg (Official Brand Mark)",
      brandHex: "#0A66C2",
      url: "https://business.linkedin.com/sales-solutions/sales-navigator",
    },
    {
      id: "metabase",
      name: "Metabase",
      category: "Pipeline Analytics",
      logoPath: "/logos/metabase.svg",
      source: "Simple Icons",
      sourceUrl: "https://github.com/simple-icons/simple-icons/blob/develop/icons/metabase.svg",
      brandHex: "#509EE3",
      url: "https://www.metabase.com",
    },
  ],

  // Section 3: Services
  services: {
    eyebrow: "Services",
    heading: {
      lead: "FROM COLD LIST TO",
      accent: "BOOKED MEETING.",
    },
    description:
      "Clay, n8n and AI systems that find, enrich and reach your ideal buyers, so your pipeline fills without the manual work.",
    allServicesLabel: "All services",
    allServicesUrl: "https://fiverr.com/upbynature", // TODO: Replace with your actual services / Fiverr profile URL
    items: [
      {
        id: "enrichment",
        badge: "THE CORE",
        title: "Lead enrichment and GTM research with Clay",
        description:
          "Multi-provider waterfall workflows that consolidate verified contact details, intent signals, and deep account research into one unified record.",
        linkText: "See how it works",
        linkUrl: "/work",
        capabilities: [
          {
            title: "Waterfall enrichment",
            description: "Multiple data providers, one clean record.",
          },
          {
            title: "Email verification",
            description: "Verified work emails before anything is sent.",
          },
          {
            title: "Phone and signal data",
            description: "Mobile numbers and buying signals when they exist.",
          },
          {
            title: "AI research",
            description: "Company summaries and personalization points.",
          },
          {
            title: "ICP scoring",
            description: "Rank accounts by fit and intent.",
          },
          {
            title: "CRM sync",
            description: "Deduplicated records pushed into HubSpot or Salesforce.",
          },
        ],
        tools: ["clay", "claude", "openai", "apollo"],
      },
      {
        id: "list-building",
        badge: "LEADS",
        title: "B2B lead list building",
        description:
          "Targeted TAM curation using executive job movements, hiring intent, and technographic triggers to identify active in-market buyers.",
        linkText: "Learn more",
        linkUrl: "/contact",
        tools: ["linkedin-sales-nav", "apollo", "google-sheets", "metabase"],
      },
      {
        id: "cold-outbound",
        badge: "OUTBOUND",
        title: "Cold outbound launch (domains, sequences, deliverability)",
        description:
          "Dedicated secondary domain setups with mailbox rotation, warmup schedules, and strict technical authentication to protect your primary domain.",
        linkText: "Learn more",
        linkUrl: "/contact",
        tools: ["instantly", "smartlead", "hubspot", "zapier"],
      },
      {
        id: "workflow-ai",
        badge: "AUTOMATION",
        title: "Workflow and AI agent automation with n8n and Claude",
        description:
          "Custom webhook orchestration connecting marketing and CRM databases with AI agents that classify sentiment and route qualified leads.",
        linkText: "Learn more",
        linkUrl: "/contact",
        tools: ["n8n", "claude", "make", "slack"],
      },
    ],
  },

  // Section 4: How I Work (Horizontal timeline)
  process: {
    eyebrow: "Process",
    heading: {
      lead: "HOW I",
      accent: "WORK.",
    },
    description: "A simple, repeatable process from first call to a pipeline that runs on its own.",
    buttonLabel: "Book a call",
    buttonUrl: "https://calendly.com/upbynature/discovery-call",
    steps: [
      {
        step: "01",
        title: "Discover",
        description: "Audit your current pipeline, pinpoint high-converting ICP criteria, and map out the data waterfall.",
      },
      {
        step: "02",
        title: "Build",
        description: "Set up secondary sending domains, Clay enrichment tables, n8n webhook pipelines, and AI scoring models.",
      },
      {
        step: "03",
        title: "Launch",
        description: "Initiate warmups, roll out personalized email sequences, and establish real-time Slack pipeline notifications.",
      },
      {
        step: "04",
        title: "Optimize",
        description: "Analyze response sentiment, prune underperforming angles, and scale volume while maintaining strict deliverability.",
      },
    ],
  },

  // Section 5: Selected Work
  // NOTE: Actual project cards are sourced from src/data/projects.ts.
  caseStudies: {
    eyebrow: "Selected work",
    heading: {
      lead: "PROVEN SYSTEMS.",
      accent: "MEASURABLE REVENUE.",
    },
    subheading: "Real client architectures engineered for high-intent B2B conversion.",
    description: "A look at the systems I build, from enrichment workflows to outbound setups.",
    buttonLabel: "All projects",
    buttonUrl: "/work",
    items: [],
  },

  // Section 6: About
  about: {
    eyebrow: "About",
    heading: {
      lead: "Hi, I'm",
      accent: "Great.",
    },
    bio: "I'm Great Obuzome, an AI automation and GTM engineer based in the London Area with a background in data analytics. I help logistics and freight companies, B2B startups, and agencies generate qualified opportunities, automate sales workflows, and eliminate repetitive manual work using Clay, n8n, Apollo, HubSpot, and AI agents.",
    photoUrl: "/images/daniel.webp",
    photoFallback: "/images/daniel.jpg",
    badgeText: "Available for retainers & projects",
    discoveryCallText: "Book a free discovery call",
    discoveryCallUrl: "https://calendly.com/upbynature/discovery-call", // TODO: Replace with real link
    stats: [
      { value: "15 hrs/wk", label: "Avg. Saved on Upwork" },
      { value: "20+", label: "GTM & AI Tool Stack" },
      { value: "4+ yrs", label: "Data & Automation" },
    ],
  },

  // Section 7: Testimonials (auto-hidden until real client quotes are added)
  testimonials: {
    eyebrow: "Testimonials",
    heading: {
      lead: "TRUSTED BY FOUNDERS",
      accent: "AND GROWTH LEADERS.",
    },
    description: "What clients say about working together.",
    buttonLabel: "",
    buttonUrl: "",
    items: [],
  },

  // Work Page Header
  workPage: {
    eyebrow: "All projects",
    heading: {
      lead: "EVERY PROJECT,",
      accent: "IN ONE PLACE.",
    },
    description: "Filter by platform or search by keyword to explore all custom outbound workflows, enrichment systems and AI automations.",
    buttonLabel: "Back to home",
    buttonUrl: "/",
  },

  // Section 8: Final CTA
  finalCta: {
    heading: {
      lead: "Ready to turn your outbound",
      accent: "into a system?",
    },
    subheading:
      "Stop wasting hours on manual prospecting and burned domains. Let's engineer an automated, scalable pipeline that books qualified meetings while you sleep.",
    ctaPrimary: { label: "Book a free discovery call", href: "https://calendly.com/upbynature/discovery-call" },
    emailLabel: "upbynature@gmail.com",
  },

  // Section 9: Contact
  contact: {
    eyebrow: "Contact",
    heading: {
      lead: "CALLS TO MAKE? ",
      accent: "LET'S TALK.",
    },
    description: "Send a message, or book a time directly.",
    buttonLabel: "Book a call",
    buttonUrl: "https://calendly.com/upbynature/discovery-call", // TODO: Replace with your actual Calendly / Cal.com link
    channels: [
      {
        name: "Email",
        handle: "upbynature@gmail.com",
        url: "mailto:upbynature@gmail.com",
        type: "email",
        description: "Direct inbox — upbynature@gmail.com",
      },
      {
        name: "WhatsApp",
        handle: "", // TODO: Confirm country code and add wa.me link if desired (PDF lists 07062123971)
        url: "",
        type: "whatsapp",
        description: "Quick chat & voice notes",
        isPlaceholderTodo: true,
      },
      {
        name: "LinkedIn",
        handle: "great-obuzome-73a71a3b5",
        url: "https://www.linkedin.com/in/great-obuzome-73a71a3b5",
        type: "linkedin",
        description: "Connect & direct message",
      },
      {
        name: "X",
        handle: "@upbynature", // TODO: Replace with your X handle
        url: "https://x.com/upbynature", // TODO: Replace with your X URL
        type: "x",
        description: "Build updates & DMs",
      },
      {
        name: "Fiverr",
        handle: "upbynature", // TODO: Replace with your Fiverr profile
        url: "https://fiverr.com/upbynature", // TODO: Replace with your Fiverr profile URL
        type: "fiverr",
        description: "Escrow orders & verified reviews",
      },
      {
        name: "Upwork",
        handle: "", // TODO: Replace with your Upwork handle
        url: "", // TODO: Replace with your real Upwork profile URL
        type: "upwork",
        description: "Enterprise contracts & milestones",
        isPlaceholderTodo: true,
      },
      {
        name: "Discord",
        handle: "", // TODO: Replace with your Discord username / server link
        url: "", // TODO: Replace with your real Discord invite URL
        type: "discord",
        description: "Community & async chat",
        isPlaceholderTodo: true,
      },
    ],
    needsOptions: [
      "Clay enrichment and research",
      "B2B lead lists",
      "Cold outbound launch",
      "n8n workflow or AI agent",
      "Not sure yet",
    ],
  },
};
