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
  headline: "AI Automation & GTM Engineer",
  phone: "07062123971",
  portfolioUrl: "https://ppweb-flax.vercel.app/",
  summary:
    "I help logistics and freight companies—as well as B2B startups and agencies—generate qualified opportunities, automate sales workflows, and eliminate repetitive operational work using AI and intelligent automation. Background spanning data analytics, KPI reporting, CRM workflows, and end-to-end outbound systems with Clay, n8n, Apollo, HubSpot, and Claude.",
  topSkills: [
    "Go-to-Market Strategy",
    "AI Automation",
    "Workflow Management",
  ],
  engagementModels: [
    "Monthly AI automation and GTM retainers",
    "B2B lead generation and appointment-setting systems",
    "AI automation consulting and implementation projects",
  ],
  skillGroups: [
    {
      category: "GTM & Outbound Stack",
      skills: [
        "Clay (waterfall enrichment & qualification)",
        "Apollo.io",
        "HubSpot & CRM Pipeline Automation",
        "Metabase",
        "B2B Prospect Research & Outbound Systems",
      ],
    },
    {
      category: "AI & Business Process Automation",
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
        "Excel & Power BI",
        "Data Cleaning & Transformation",
        "KPI Tracking & Management Dashboards",
        "Statistical & Process Analysis",
      ],
    },
    {
      category: "Deliverability & Ops",
      skills: [
        "Instantly.ai & Smartlead",
        "Secondary Domain Isolation",
        "SPF / DKIM / DMARC Alignment",
        "Automated Reporting Workflows",
        "Deduplication & CRM Hygiene",
      ],
    },
  ] as SkillGroup[],

  experience: [
    {
      role: "GTM Engineer",
      company: "Spectra",
      period: "August 2026 – Present",
      location: "London Area, United Kingdom",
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
      location: "London Area, United Kingdom",
      highlights: [
        "Automated repetitive reporting and data-handling tasks for international clients, saving an average of 15 hours/week.",
        "Cleaned and transformed messy datasets and delivered dashboards and management reports.",
        "Designed workflows connecting business apps, CRMs, and spreadsheets.",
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
