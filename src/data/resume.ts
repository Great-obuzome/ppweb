export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  location?: string;
  highlights: string[];
  isPlaceholderTodo?: boolean;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period?: string;
  details?: string;
  isPlaceholderTodo?: boolean;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const resumeData = {
  headline: "GTM Engineer (Remote)",
  phone: "07062123971",
  portfolioUrl: "https://ppweb-flax.vercel.app/",
  summary:
    "GTM Engineer based in Africa and working remotely with clients worldwide. I build outbound systems that turn target markets into qualified pipeline: ICP research, lead sourcing and enrichment, personalised outreach, and follow-up for logistics and freight companies, B2B startups and agencies. I use Clay, Apollo, HubSpot, n8n and AI agents to automate the work, backed by a data analytics background.",
  topSkills: [
    "GTM Engineering",
    "Outbound & Enrichment",
    "AI Automation",
    "Data Analytics",
  ],
  engagementModels: [
    "B2B lead generation and appointment-setting systems",
    "Monthly GTM and AI automation retainers",
    "AI automation consulting and implementation projects",
  ],
  skillGroups: [
    {
      category: "GTM, ICP Research & Outbound",
      skills: [
        "ICP & Market Research",
        "Lead Sourcing & Waterfall Enrichment (Clay)",
        "Apollo.io & Decision-Maker Prospecting",
        "Personalised Outreach & Follow-Up Workflows",
        "B2B Prospect Research & Qualification",
      ],
    },
    {
      category: "Deliverability, CRM & Pipeline",
      skills: [
        "Instantly.ai & Smartlead",
        "Secondary Domain Isolation",
        "SPF / DKIM / DMARC Alignment",
        "HubSpot & CRM Pipeline Automation",
        "Deduplication & CRM Hygiene",
      ],
    },
    {
      category: "AI Automation",
      skills: [
        "n8n (webhooks, Code nodes & app integrations)",
        "AI Agents",
        "Claude & OpenAI",
        "Google Sheets Automation",
        "Intelligent Task Routing & Follow-ups",
      ],
    },
    {
      category: "Data Analytics & BI",
      skills: [
        "SQL & Python",
        "Excel, Power BI & Metabase",
        "Data Cleaning & Transformation",
        "KPI Tracking & Management Dashboards",
        "Statistical & Process Analysis",
      ],
    },
  ] as SkillGroup[],

  experience: [
    {
      role: "GTM Engineer",
      company: "Spectra",
      period: "August 2026 – Present",
      location: "Remote (Working Worldwide)",
      highlights: [
        "Developed outbound and pipeline systems tailored for B2B logistics and freight clients.",
        "Created targeted prospect lists and decision-maker databases, enriching and qualifying leads for multiple clients.",
        "Designed personalized outbound workflows with automated follow-ups, achieving high reply rates and booked meetings.",
        "Automated CRM updates, reducing manual administrative tasks and improving operational efficiency.",
      ],
    },
    {
      role: "AI Automation Specialist",
      company: "Upwork",
      period: "August 2023 – Present",
      location: "Remote (Working Worldwide)",
      highlights: [
        "Designed workflows connecting business apps, CRMs, and spreadsheets.",
        "Automated repetitive reporting and data-handling tasks for international clients, saving an average of 15 hours/week.",
        "Cleaned and transformed messy datasets and delivered dashboards and management reports.",
      ],
    },
    {
      role: "Lead Data Analyst",
      company: "Cloud Forge Academy",
      period: "September 2025 – May 2026",
      highlights: [
        "Led a team of data analysts to deliver KPI reporting and performance insights.",
        "Applied statistical analysis to strengthen data-driven decision-making processes.",
        "Built dashboards and reports utilized by stakeholders for strategic planning.",
      ],
    },
    {
      role: "Data Analyst Intern",
      company: "Excelerate",
      period: "December 2025 – January 2026",
      location: "Dubai, United Arab Emirates",
      highlights: [
        "Conducted in-depth analysis of diverse datasets to identify key trends and insights, presenting findings to stakeholders.",
        "Cleaned, transformed, and visualized data across multiple projects on tight delivery schedules.",
        "Collaborated remotely on data analysis, cleaning, and visualization workflows.",
      ],
    },
    {
      role: "Clinical Data Analyst",
      company: "Rose of Sharon Diagnostic Center",
      period: "January 2024 – September 2025",
      highlights: [
        "Analyzed clinical and operational data to support patient care and management decisions.",
        "Collected, cleaned, and validated data from multiple sources, improving reporting accuracy.",
        "Developed KPI dashboards and reports used by management for strategic planning.",
      ],
    },
    {
      role: "Junior Data Analyst",
      company: "Analogue Shifts",
      period: "February 2022 – January 2024",
      highlights: [
        "Supported full-time data collection, analysis, and reporting over a two-year tenure.",
        "Collected and organized multi-source data into clean, analysis-ready datasets.",
        "Produced management KPI reports and automated recurring reporting tasks, saving significant weekly time.",
      ],
    },
  ] as ExperienceEntry[],

  education: [
    {
      degree: "Data Science",
      institution: "Rochester Institute of Technology",
    },
    {
      degree: "Higher Education",
      institution: "University of Benin",
    },
  ] as EducationEntry[],

  // Optional direct PDF path (drop file in /public/resume.pdf to show direct download button)
  pdfUrl: "",
};
