// Blur client names, emails and data in the recording.

export interface FeaturedReview {
  quote: string;
  author: string;
  role: string;
  platform: "upwork" | "fiverr" | "linkedin" | "direct";
  platformLogo?: string;
}

export interface FeaturedWorkflowStep {
  step: string;
  title: string;
  desc: string;
  tool: string;
}

export interface FeaturedCaseStudy {
  category: string;
  title: string;
  summary: string;
  thumbnail: string;
  videoUrl?: string; // MP4 in /public/work, YouTube embed URL, or Loom URL
  videoDuration?: string;
  tools: string[];
  problem?: string;
  whatIBuilt?: string;
  workflowSteps?: FeaturedWorkflowStep[];
  results?: string[];
  review?: FeaturedReview;
}

/**
 * Featured Case Study Configuration
 * NOTE: If either title or thumbnail is empty (""), the featured card in Selected Work will be completely hidden.
 * Any empty sub-field (e.g. review, videoUrl, results) will be omitted from the detail page.
 * Populate with a real project and blurred recording before publishing.
 */
export const featuredCaseStudy: FeaturedCaseStudy = {
  // TODO: Set category for your real featured case study
  category: "",

  // TODO: Set real case study title (leave empty "" to hide the featured card)
  title: "",

  // TODO: Set real 2-3 line summary (no invented metrics)
  summary: "",

  // TODO: Set thumbnail image path in /public/work (e.g. "/work/featured-thumb.svg")
  thumbnail: "",

  // TODO: Set real video URL (local MP4 e.g. "/work/walkthrough.mp4", or YouTube / Loom embed URL)
  // Blur client names, emails and data in the recording.
  videoUrl: "",
  videoDuration: "",

  // TODO: Specify tool IDs matching /public/logos (e.g. "clay", "n8n", "claude", "smartlead")
  tools: [],

  // TODO: Describe the real client problem
  problem: "",

  // TODO: Describe what you actually built
  whatIBuilt: "",

  // TODO: Real workflow steps
  workflowSteps: [],

  // TODO: Verified outcome metrics only
  results: [],

  // TODO: Real client review quote only (omit if none yet)
  review: undefined,
};
