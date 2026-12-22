"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteContent, StatItem } from "@/data/content";
import { ArrowUpRight, FileText } from "lucide-react";

export function About() {
  const { about, brand, navigation } = siteContent;
  const bookingUrl = navigation.ctaPrimary.href || brand.calendlyUrl;

  return (
    <section
      id="about"
      className="pt-8 sm:pt-12 pb-24 px-6 bg-[#F7F1DB] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Huge full-width "ABOUT ME" heading with vertical gradient fading into #F7F1DB */}
        <div className="w-full text-center mb-10 sm:mb-14 lg:mb-16 select-none overflow-hidden">
          <h1
            className="font-sans font-semibold uppercase tracking-[-0.045em] leading-[0.86] whitespace-nowrap bg-clip-text text-transparent mx-auto"
            style={{
              fontSize: "clamp(3.6rem, 15.2vw, 12.75rem)",
              backgroundImage:
                "linear-gradient(180deg, #1F4633 0%, rgba(31, 70, 51, 0.72) 52%, #F7F1DB 100%)",
              WebkitBackgroundClip: "text",
            }}
          >
            ABOUT ME
          </h1>
        </div>

        {/* Two-column editorial layout: on mobile photo appears above text; on desktop text left, photo right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column (Desktop) / Below Photo (Mobile): Heading, Bio, Stats, Buttons */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start text-left">
            {/* Heading: "Hi, I'm Great." ("Great." in #1F4633) */}
            <h2 className="text-4xl sm:text-5xl md:text-[56px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#050409] mb-6">
              {typeof about.heading === "string" ? (
                about.heading
              ) : (
                <>
                  {about.heading.lead}{" "}
                  <span className="text-[#1F4633]">{about.heading.accent}</span>
                </>
              )}
            </h2>

            {/* Bio Body Text */}
            <p className="text-base sm:text-lg text-[#050409]/80 font-normal leading-relaxed mb-10 max-w-2xl">
              {about.bio}
            </p>

            {/* Existing Three Stats Row */}
            {about.stats.some((s) => !s.isPlaceholderTodo) && (
              <div className="grid grid-cols-3 gap-5 sm:gap-10 pt-6 border-t border-[#1F4633]/15 w-full max-w-xl mb-10">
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

            {/* Buttons: Work with me (solid #1F4633) + View Resume / CV */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1F4633] hover:bg-[#153324] text-[#F7F1DB] text-sm font-medium tracking-wide transition-colors shadow-sm"
              >
                <span>Work with me</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <Link
                href="/resume"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#050409] text-[#050409] hover:text-[#F7F1DB] border border-[#1F4633]/25 text-sm font-medium tracking-wide transition-colors"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>View Resume / CV</span>
              </Link>
            </div>
          </div>

          {/* Right Column (Desktop) / Below Header (Mobile): Sharp rectangular portrait with tilted #1F4633 backing */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end py-4">
            <div className="relative group w-[290px] sm:w-[340px] lg:w-[380px] max-w-full aspect-[4/5]">
              {/* Solid #1F4633 tilted rectangle behind photo (~4deg, sharp edges) */}
              <div
                className="absolute inset-0 bg-[#1F4633] rotate-[4deg] translate-x-2 translate-y-2 pointer-events-none transition-transform duration-300 ease-out group-hover:rotate-[5.5deg] motion-reduce:transform-none"
                aria-hidden="true"
              />

              {/* Tall rectangular photo frame — zero rounded border */}
              <div className="relative w-full h-full overflow-hidden bg-[#FFFDF6] shadow-xl">
                <Image
                  src={about.photoUrl}
                  alt="Great Obuzome, AI Automation & GTM engineer"
                  fill
                  sizes="(max-width: 640px) 290px, (max-width: 1024px) 340px, 400px"
                  priority
                  className="object-cover object-top select-none"
                />
              </div>

              {/* "Available for retainers & projects" badge on the photo */}
              <div className="absolute bottom-4 left-4 bg-[#FFFDF6]/95 backdrop-blur-md px-3.5 py-2 border border-[#1F4633]/20 shadow-md flex items-center gap-2 z-20">
                <span
                  className="w-2 h-2 rounded-full bg-[#1F4633] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-[#050409] tracking-tight whitespace-nowrap">
                  {about.badgeText}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
