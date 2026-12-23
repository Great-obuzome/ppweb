"use client";

import React, { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { FinalCtaAndFooter } from "@/components/FinalCtaAndFooter";
import { projects, ProjectItem } from "@/data/projects";
import { blueprints } from "@/data/blueprints";
import { siteContent } from "@/data/content";
import { ProjectCard } from "@/components/ProjectCard";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import { SectionHeader } from "@/components/SectionHeader";
import { Search, Filter, Download, FileJson, FileText } from "lucide-react";

type CategoryFilter = "All" | "Clay" | "n8n" | "Outbound" | "AI Agents" | "Dashboards";

export default function WorkLibraryPage() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(12);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories: CategoryFilter[] = ["All", "Clay", "n8n", "Outbound", "AI Agents", "Dashboards"];

  // Filter projects by category and search query
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tools.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const displayedProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#F7F1DB] via-[#F1ECD5] to-[#E6E4C6] text-[#050409]">
      {/* Navbar with same brand header */}
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 sm:px-10 pt-[var(--mobile-page-top)] md:pt-16 pb-24">
        {/* Unified Section Header */}
        <SectionHeader
          as="h1"
          eyebrow={siteContent.workPage.eyebrow}
          split={siteContent.workPage.heading}
          description={siteContent.workPage.description}
          buttonLabel={siteContent.workPage.buttonLabel}
          buttonUrl={siteContent.workPage.buttonUrl}
          bottomSpacing="mb-8"
        />

        {/* Filter Chips & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#050409]/10">
          {/* Category Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleCount(12);
                }}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 active:scale-95 ${
                  selectedCategory === cat
                    ? "bg-[#050409] text-[#F7F1DB] shadow-sm"
                    : "bg-white/80 text-[#050409]/75 hover:bg-white hover:text-[#050409] border border-[#050409]/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#050409]/40 pointer-events-none" />
            <input
              type="text"
              placeholder="Search systems, tools..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(12);
              }}
              className="w-full bg-white/90 border border-[#050409]/15 rounded-full pl-10 pr-4 py-2 text-xs font-medium text-[#050409] placeholder:text-[#050409]/40 focus:outline-none focus:border-[#1F4633] transition-colors shadow-2xs"
            />
          </div>
        </div>

        {/* Projects Grid */}
        {displayedProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                onOpenModal={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center flex flex-col items-center justify-center bg-white/40 rounded-3xl border border-[#050409]/10 p-8">
            <Filter className="w-8 h-8 text-[#050409]/30 mb-3" />
            <h3 className="text-base font-bold text-[#050409] mb-1">No matching projects found</h3>
            <p className="text-xs text-[#050409]/60 max-w-xs mb-4">
              Try adjusting your category filter or search keywords.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="text-xs font-bold text-[#1F4633] underline underline-offset-4"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Load More Button */}
        {hasMore && (
          <div className="mt-14 text-center">
            <button
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="px-8 py-3.5 rounded-full bg-[#050409] hover:bg-[#1F4633] text-[#F7F1DB] text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-sm active:scale-95"
            >
              Load more
            </button>
          </div>
        )}

        {/* Open Blueprints & Downloadable Artifacts Strip */}
        <section className="mt-16 pt-12 border-t border-[#1F4633]/15">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1F4633] block mb-1.5">
                Open blueprints
              </span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#050409]">
                Inspectable n8n workflows &amp; outbound SOPs
              </h2>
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
                  <h3 className="text-sm font-bold text-[#050409] group-hover:text-[#1F4633] transition-colors leading-snug mb-1.5">
                    {bp.title}
                  </h3>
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
        </section>
      </main>

      {/* Case Study Detail Modal */}
      <CaseStudyModal
        project={selectedProject}
        projectsList={filteredProjects}
        onSelectProject={setSelectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Footer */}
      <FinalCtaAndFooter />
    </div>
  );
}
