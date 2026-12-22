export interface EnrichedRow {
  id: string;
  company: string;
  website: string;
  industry: string;
  headcount: string;
  decisionMaker: {
    name: string;
    title: string;
    avatar: string;
  };
  workEmail: string;
  emailStatus: "verified" | "catchall" | "pending";
  emailConfidence: string;
  techStack: string[];
  funding: string;
  waterfallLog: string;
}

const SAMPLE_PROFILES = [
  {
    industry: "B2B SaaS / RevOps",
    headcount: "80-150 employees",
    funding: "Series A ($12M)",
    stacks: [
      ["HubSpot", "Clay", "Slack"],
      ["Salesforce", "Apollo.io", "Instantly"],
      ["Linear", "Notion", "Stripe"],
    ],
    people: [
      { name: "Sample Contact 1", title: "VP of Sales", avatar: "S1", handle: "contact1" },
      { name: "Sample Contact 2", title: "Head of Growth", avatar: "S2", handle: "contact2" },
      { name: "Sample Contact 3", title: "Founder & CEO", avatar: "S3", handle: "contact3" },
    ],
  },
  {
    industry: "Developer Tools",
    headcount: "50-120 employees",
    funding: "Seed ($6M)",
    stacks: [
      ["HubSpot", "Segment", "Slack"],
      ["Apollo.io", "Smartlead", "n8n"],
      ["GitHub", "PostHog", "Stripe"],
    ],
    people: [
      { name: "Sample Contact A", title: "Head of Revenue", avatar: "SA", handle: "revenue" },
      { name: "Sample Contact B", title: "Growth Lead", avatar: "SB", handle: "growth" },
      { name: "Sample Contact C", title: "Co-founder", avatar: "SC", handle: "founder" },
    ],
  },
  {
    industry: "B2B Logistics Tech",
    headcount: "200-350 employees",
    funding: "Series B ($34M)",
    stacks: [
      ["Salesforce", "Clay", "Gong"],
      ["HubSpot", "Smartlead", "Make"],
      ["Snowflake", "Metabase", "Slack"],
    ],
    people: [
      { name: "Demo Lead 01", title: "Director of Sales", avatar: "D1", handle: "sales" },
      { name: "Demo Lead 02", title: "RevOps Manager", avatar: "D2", handle: "revops" },
      { name: "Demo Lead 03", title: "VP Marketing", avatar: "D3", handle: "marketing" },
    ],
  },
];

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function generateSampleEnrichment(rawName: string): EnrichedRow[] {
  const company = rawName.trim() || "Acme Corp";
  const slug = company.toLowerCase().replace(/[^a-z0-9]/g, "") || "sample";
  const domain = `${slug}.example.com`;
  const profile = SAMPLE_PROFILES[hashString(slug) % SAMPLE_PROFILES.length];

  const confidenceLabels = ["Verified (sample)", "Verified (sample)", "Direct + email (sample)"];
  const logs = [
    "Provider 1: not found, Provider 2: found (Clay Waterfall)",
    "Provider 1: found (Apollo Waterfall)",
    "Provider 1: not found, Provider 2: found (Dropcontact)",
  ];

  return profile.people.map((person, index) => ({
    id: `row-${index + 1}`,
    company,
    website: domain,
    industry: profile.industry,
    headcount: profile.headcount,
    decisionMaker: {
      name: person.name,
      title: person.title,
      avatar: person.avatar,
    },
    workEmail: `${person.handle}@${domain}`,
    emailStatus: "verified",
    emailConfidence: confidenceLabels[index],
    techStack: profile.stacks[index],
    funding: profile.funding,
    waterfallLog: logs[index],
  }));
}

export const tryItContent = {
  header: {
    eyebrow: "Try it",
    lead: "DON'T READ ABOUT IT.",
    accent: "WATCH IT WORK.",
    description: "Type a company and watch a waterfall enrichment run.",
  },
  examples: ["Acme Corp", "Horizon Labs", "Nexus AI"],
  disclaimer: "Demo with sample data. Real builds use live providers.",
  completion: {
    title: "Want this on your own list?",
    description: "I build custom waterfall tables, AI scrapers, and outbound engines tailored to your exact TAM.",
    buttonLabel: "Work with me",
    buttonUrl: "/contact", // TODO: Replace with your actual Calendly / Cal.com link
  },
};
