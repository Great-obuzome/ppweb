export interface BlueprintItem {
  id: string;
  title: string;
  description: string;
  format: "n8n JSON" | "Checklist";
  fileUrl: string;
  fileName: string;
  category: "n8n" | "Outbound" | "AI Agents" | "CRM";
}

export const blueprints: BlueprintItem[] = [
  {
    id: "bp-inbound-routing",
    title: "Inbound Lead Enrichment & Slack Routing",
    description:
      "Webhook normalizer, personal-email filter, enrichment API call, ICP scoring function, and Slack battlecard alert.",
    format: "n8n JSON",
    fileUrl: "/templates/n8n-inbound-lead-routing.json",
    fileName: "n8n-inbound-lead-routing.json",
    category: "n8n",
  },
  {
    id: "bp-reply-triage",
    title: "Outbound Reply Triage & Draft Agent",
    description:
      "Deterministic OOO/unsubscribe pre-filter before calling Claude to classify reply intent and draft AE responses.",
    format: "n8n JSON",
    fileUrl: "/templates/n8n-reply-triage-agent.json",
    fileName: "n8n-reply-triage-agent.json",
    category: "AI Agents",
  },
  {
    id: "bp-crm-sync",
    title: "CRM Field Normalization & Dedupe Sync",
    description:
      "Standardizes domains, company suffixes, emails, and phones with a dedupe key guard and Google Sheets audit log.",
    format: "n8n JSON",
    fileUrl: "/templates/n8n-crm-dedupe-sync.json",
    fileName: "n8n-crm-dedupe-sync.json",
    category: "CRM",
  },
  {
    id: "bp-dns-checklist",
    title: "Cold Outbound DNS & Deliverability Checklist",
    description:
      "Pre-launch SOP covering secondary domain isolation, SPF/DKIM/DMARC, warmup ramps, catch-alls, and bounce guards.",
    format: "Checklist",
    fileUrl: "/templates/cold-outbound-dns-checklist.md",
    fileName: "cold-outbound-dns-checklist.md",
    category: "Outbound",
  },
];
