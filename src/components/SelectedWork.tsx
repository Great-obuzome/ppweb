"use client";

import React, { useState } from "react";
import { siteContent } from "@/data/content";
import { projects, ProjectItem } from "@/data/projects";
import { blueprints } from "@/data/blueprints";
import { ProjectCard } from "./ProjectCard";
import { FeaturedCaseStudyCard } from "./FeaturedCaseStudyCard";
import { CaseStudyModal } from "./CaseStudyModal";
import { SectionHeader } from "./SectionHeader";
import { Download, FileJson, FileText } from "lucide-react";

export function SelectedWork() {
  const { caseStudies } = siteContent;
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Take the 6 featured projects for Section 5
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);

  return (
    <section
      id="work"
      className="relative w-full pt-24 sm:pt-28 pb-20 sm:pb-24 px-6 sm:px-10 overflow-hidden bg-gradient-to-b from-[#F7F1DB] via-[#F1ECD5] to-[#FAF6E8]"
    >
      {/* 1. Seamless Gradient & Dotted Grid Canvas */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Soft radial glow of #1F4633 at ~6% opacity */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-[#1F4633]/[0.06] blur-[140px] pointer-events-none" />

        {/* Faint dotted grid overlay matching hero */}
        <svg className="absolute inset-0 w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="work-grid-dots" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.1" fill="#050409" fillOpacity="0.06" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#work-grid-dots)" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto z-10">
        {/* Reusable SectionHeader */}
        <SectionHeader
          eyebrow={caseStudies.eyebrow}
          split={caseStudies.heading}
          description={caseStudies.description}
          buttonLabel={caseStudies.buttonLabel}
          buttonUrl={caseStudies.buttonUrl}
        />

        {/* Featured Case Study Card (full-width above the 6-card grid) */}
        <FeaturedCaseStudyCard />

        {/* 2. Cards with Thumbnails Grid: 3 columns x 2 rows (6 cards) on desktop, 2 on tablet, 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onOpenModal={setSelectedProject}
            />
          ))}
        </div>

        {/* 3. Open Blueprints & Downloadable Artifacts Strip */}
        <div className="mt-14 pt-10 border-t border-[#1F4633]/15">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1F4633] block mb-1.5">
                Open blueprints
              </span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#050409]">
                Inspectable n8n workflows &amp; outbound SOPs
              </h3>
            </div>
            <span className="text-xs text-[#050409]/65 max-w-xs sm:text-right">
              Real starter JSON files and checklists you can import or adapt right away.
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {blueprints.map((bp) => (
              <a
                key={bp.id}
                href={bp.fileUrl}
                download={bp.fileName}
                className="group flex flex-col justify-between p-4 rounded-2xl bg-white/80 hover:bg-white border border-[#1F4633]/15 hover:border-[#1F4633]/40 shadow-2xs hover:shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#1F4633]/10 text-[#1F4633]">
                      {bp.format === "n8n JSON" ? (
                        <FileJson className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <FileText className="w-3 h-3" aria-hidden="true" />
                      )}
                      {bp.format}
                    </span>
                    <Download className="w-3.5 h-3.5 text-[#1F4633]/70 group-hover:text-[#1F4633] transition-colors" aria-hidden="true" />
                  </div>
                  <h4 className="text-sm font-bold text-[#050409] group-hover:text-[#1F4633] transition-colors leading-snug mb-1.5">
                    {bp.title}
                  </h4>
                  <p className="text-xs text-[#050409]/70 leading-relaxed">
                    {bp.description}
                  </p>
                </div>

                <span className="mt-4 pt-3 border-t border-[#1F4633]/10 text-[11px] font-mono text-[#1F4633] font-semibold truncate">
                  ↓ {bp.fileName}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <CaseStudyModal
        project={selectedProject}
        projectsList={featuredProjects}
        onSelectProject={setSelectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
