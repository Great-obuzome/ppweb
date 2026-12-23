"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteContent, StatItem } from "@/data/content";
import { FileText } from "lucide-react";

const QUICK_FACTS = [
  {
    label: "FOCUS",
    value: "GTM engineering and outbound systems",
  },
  {
    label: "TOOLS",
    value: "Clay, Apollo, HubSpot, n8n, AI agents and more across my GTM stack",
  },
  {
    label: "WORK WITH ME",
    value: "Directly, or through Upwork and Fiverr",
  },
];

export function About() {
  const { about } = siteContent;

  return (
    <section
      id="about"
      className="pt-[var(--mobile-page-top)] pb-20 md:pt-14 md:pb-24 px-6 bg-[#F7F1DB] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Huge full-width "ABOUT ME" gradient header (~25% smaller on mobile, clear space below navbar) */}
        <div className="w-full text-center mb-10 sm:mb-14 lg:mb-16 select-none overflow-hidden">
          <h1
            className="font-sans font-semibold uppercase tracking-[-0.045em] leading-[0.86] whitespace-nowrap bg-clip-text text-transparent mx-auto text-[clamp(2.6rem,11.4vw,4.5rem)] md:text-[clamp(5.5rem,15.2vw,12.75rem)]"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #1F4633 0%, rgba(31, 70, 51, 0.72) 52%, #F7F1DB 100%)",
              WebkitBackgroundClip: "text",
            }}
          >
            ABOUT ME
          </h1>
        </div>

        {/* Mobile order: Intro -> Portrait -> What I do / Quick facts / Stats / Resume.
            Desktop order: Intro + Details stacked on left, Portrait aligned on right. */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-y-10 lg:gap-x-16 items-start">
          {/* 1. INTRO: Heading & one-line positioning */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 flex flex-col items-start text-left">
            <h2 className="text-4xl sm:text-5xl md:text-[54px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#050409] mb-4">
              Hi, I&apos;m{" "}
              <span className="text-[#1F4633]">Great Obuzome.</span>
            </h2>
            <p className="text-base sm:text-lg md:text-[19px] text-[#050409]/78 font-normal leading-relaxed max-w-xl">
              GTM Engineer working remotely. I help logistics, freight and B2B teams build a steady sales pipeline.
            </p>
          </div>

          {/* 2. PORTRAIT: Sharp full-resolution photo over tilted #1F4633 block (no badge) */}
          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 flex justify-center lg:justify-end py-2 lg:pt-2">
            <div className="relative group w-[290px] sm:w-[340px] lg:w-[380px] max-w-full aspect-[4/5]">
              {/* Solid #1F4633 tilted rectangle behind photo (~4deg, sharp edges) */}
              <div
                className="absolute inset-0 bg-[#1F4633] rotate-[4deg] translate-x-2 translate-y-2 pointer-events-none transition-transform duration-300 ease-out group-hover:rotate-[5.5deg] motion-reduce:transform-none"
                aria-hidden="true"
              />

              {/* Tall rectangular photo frame — zero rounded border, zero filter/blur/scale */}
              <div className="relative w-full h-full overflow-hidden bg-[#FFFDF6] shadow-xl">
                <Image
                  src={about.photoUrl}
                  alt="Great Obuzome, GTM Engineer"
                  fill
                  quality={90}
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 380px, 420px"
                  priority
                  className="object-cover object-top select-none"
                />
              </div>
            </div>
          </div>

          {/* 3. DETAILS: What I do, Quick facts, Stats, View Resume / CV */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 flex flex-col items-start text-left space-y-10">
            {/* What I do */}
            <div className="space-y-3 max-w-xl">
              <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#050409]">
                What I do
              </h3>
              <p className="text-[15px] sm:text-base text-[#050409]/78 leading-relaxed">
                I find the right companies and decision-makers, enrich their data, and run personalised outreach and follow-up.
              </p>
              <p className="text-[15px] sm:text-base text-[#050409]/78 leading-relaxed">
                I connect it all with Clay, Apollo, HubSpot and n8n, so every lead is tracked and followed up.
              </p>
            </div>

            {/* Quick facts — 3 rows separated by thin lines */}
            <dl className="w-full max-w-xl border-y border-[#1F4633]/15 divide-y divide-[#1F4633]/15">
              {QUICK_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                >
                  <dt className="sm:col-span-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#1F4633]">
                    {fact.label}
                  </dt>
                  <dd className="sm:col-span-8 text-[15px] text-[#050409]/85 leading-snug">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Existing three stats */}
            {about.stats.some((s) => !s.isPlaceholderTodo) && (
              <div className="grid grid-cols-3 gap-5 sm:gap-10 w-full max-w-xl">
                {about.stats
                  .filter((s) => !s.isPlaceholderTodo)
                  .map((stat: StatItem, idx: number) => (
                    <div key={idx} className="flex flex-col">
                      <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1F4633]">
                        {stat.value}
                      </div>
                      <div className="text-[11px] sm:text-xs font-medium tracking-wider uppercase text-[#050409]/65 mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {/* View Resume / CV button */}
            <div>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#050409] text-[#050409] hover:text-[#F7F1DB] border border-[#1F4633]/25 text-sm font-medium tracking-wide transition-colors"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>View Resume / CV</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
