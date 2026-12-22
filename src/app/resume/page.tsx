import React from "react";
import Link from "next/link";
import { ArrowLeft, Download, Mail, Phone, ExternalLink } from "lucide-react";
import { siteContent } from "@/data/content";
import { resumeData } from "@/data/resume";
import { blueprints } from "@/data/blueprints";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const metadata = {
  title: `Resume & CV — ${siteContent.brand.creator} | ${siteContent.brand.name}`,
  description: resumeData.summary,
};

export default function ResumePage() {
  const { brand } = siteContent;
  const realExperience = resumeData.experience.filter((e) => !e.isPlaceholderTodo);
  const realEducation = resumeData.education.filter((e) => !e.isPlaceholderTodo);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F1DB] text-[#050409] print:bg-white">
      <div className="print:hidden">
        <Navbar />
      </div>

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 sm:px-10 py-10 sm:py-14 print:p-0 print:max-w-none">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#050409]/70 hover:text-[#1F4633] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-3">
            {resumeData.pdfUrl && (
              <a
                href={resumeData.pdfUrl}
                download
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-[#1F4633] text-[#1F4633] hover:text-[#F7F1DB] border border-[#1F4633]/25 text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            )}
            <PrintResumeButton />
          </div>
        </div>

        {/* Clean ATS-friendly Resume Sheet */}
        <article className="bg-white rounded-[24px] p-8 sm:p-12 border border-[#1F4633]/15 shadow-sm print:shadow-none print:border-0 print:rounded-none print:p-6 space-y-8">
          {/* Header */}
          <header className="pb-6 border-b border-[#1F4633]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#050409]">
                {brand.creator}
              </h1>
              <p className="text-base font-semibold text-[#1F4633] mt-1">
                {resumeData.headline}
              </p>
              <p className="text-xs text-[#050409]/65 mt-1">
                {brand.name} · {brand.location} · {brand.availability}
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-1.5 text-xs font-medium text-[#050409]/80">
              <a
                href={`mailto:${brand.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#1F4633]"
              >
                <Mail className="w-3.5 h-3.5 text-[#1F4633]" aria-hidden="true" />
                <span>{brand.email}</span>
              </a>
              {resumeData.phone && (
                <a
                  href={`tel:${resumeData.phone}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#1F4633]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#1F4633]" aria-hidden="true" />
                  <span>{resumeData.phone}</span>
                </a>
              )}
              <a
                href={brand.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#1F4633]"
              >
                <span>linkedin.com/in/great-obuzome-73a71a3b5</span>
                <ExternalLink className="w-3 h-3 text-[#1F4633]" aria-hidden="true" />
              </a>
              {resumeData.portfolioUrl && (
                <a
                  href={resumeData.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#1F4633] print:hidden"
                >
                  <span>ppweb-flax.vercel.app</span>
                  <ExternalLink className="w-3 h-3 text-[#1F4633]" aria-hidden="true" />
                </a>
              )}
            </div>
          </header>

          {/* Summary */}
          <section className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#1F4633]">
              Summary
            </h2>
            <p className="text-sm sm:text-[15px] text-[#050409]/80 leading-relaxed">
              {resumeData.summary}
            </p>
            {resumeData.topSkills && resumeData.topSkills.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {resumeData.topSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-[#1F4633]/10 text-[#1F4633] text-[11px] font-bold tracking-wide"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </section>

          {/* How We Can Work Together */}
          {resumeData.engagementModels && resumeData.engagementModels.length > 0 && (
            <section className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#1F4633]">
                How We Can Work Together
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-medium text-[#050409]/80">
                {resumeData.engagementModels.map((model) => (
                  <li
                    key={model}
                    className="p-3 rounded-xl bg-[#FAF6E8]/70 border border-[#1F4633]/12 print:bg-transparent"
                  >
                    {model}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Technical Skills Matrix */}
          <section className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#1F4633]">
              Core Skills &amp; Stack
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {resumeData.skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="p-4 rounded-xl bg-[#FAF6E8]/70 border border-[#1F4633]/12 print:bg-transparent print:border-[#050409]/15"
                >
                  <h3 className="text-xs font-bold text-[#050409] mb-2">
                    {group.category}
                  </h3>
                  <ul className="space-y-1 text-xs text-[#050409]/75">
                    {group.skills.map((skill) => (
                      <li key={skill} className="flex items-start gap-2">
                        <span className="text-[#1F4633] font-bold">·</span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          {realExperience.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#1F4633]">
                Experience
              </h2>
              <div className="space-y-5">
                {realExperience.map((role, idx) => (
                  <div key={idx} className="border-l-2 border-[#1F4633]/25 pl-4 space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#050409]">
                        {role.role} · <span className="text-[#1F4633]">{role.company}</span>
                      </h3>
                      <span className="text-xs font-mono text-[#050409]/65">
                        {role.period}
                      </span>
                    </div>
                    {role.location && (
                      <p className="text-xs text-[#050409]/65">{role.location}</p>
                    )}
                    <ul className="space-y-1 text-xs text-[#050409]/80 leading-relaxed pt-1">
                      {role.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#1F4633] font-bold">–</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {realEducation.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#1F4633]">
                Education &amp; Certifications
              </h2>
              <div className="space-y-2.5">
                {realEducation.map((edu, idx) => (
                  <div key={idx} className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="text-sm font-bold text-[#050409]">{edu.degree}</span>
                      <span className="text-xs text-[#050409]/70"> · {edu.institution}</span>
                      {edu.details && (
                        <p className="text-xs text-[#050409]/65 mt-0.5">{edu.details}</p>
                      )}
                    </div>
                    {edu.period && (
                      <span className="text-xs font-mono text-[#050409]/65">{edu.period}</span>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Downloadable Engineering Artifacts */}
          <section className="space-y-3 pt-4 border-t border-[#1F4633]/15">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#1F4633]">
              Open Blueprints &amp; Starter Artifacts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {blueprints.map((bp) => (
                <a
                  key={bp.id}
                  href={bp.fileUrl}
                  download={bp.fileName}
                  className="flex items-start justify-between gap-3 p-3 rounded-xl border border-[#1F4633]/12 hover:border-[#1F4633]/40 bg-[#FAF6E8]/40 hover:bg-[#FAF6E8] transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#050409] truncate">
                      {bp.title}
                    </div>
                    <div className="text-[11px] font-mono text-[#1F4633] mt-0.5">
                      {bp.format} · {bp.fileName}
                    </div>
                  </div>
                  <Download className="w-3.5 h-3.5 text-[#1F4633] shrink-0 mt-0.5 print:hidden" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        </article>
      </main>

      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
