"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { siteContent, StepItem } from "@/data/content";
import { SectionHeader } from "./SectionHeader";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export function HowIWork() {
  const { process } = siteContent;
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();

  const revealed = shouldReduceMotion || isInView;

  return (
    <section id="process" className="py-24 px-6 bg-[#FAF6E8] border-y border-[#1F4633]/10">
      <div className="max-w-6xl mx-auto">
        {/* Reusable SectionHeader */}
        <SectionHeader
          eyebrow={process.eyebrow}
          split={process.heading}
          description={process.description}
          buttonLabel={process.buttonLabel}
          buttonUrl={process.buttonUrl}
        />

        {/* 4-step timeline: horizontal on desktop, vertical on mobile */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Desktop horizontal connecting line (draws left to right over 2s, hitting each badge in sync) */}
          <div className="hidden md:block absolute top-7 left-7 right-12 h-[2px] bg-[#1F4633]/12 z-0 overflow-hidden" aria-hidden="true">
            <motion.div
              className="w-full h-full bg-[#1F4633]/45 origin-left"
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: revealed ? 1 : 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 2.0,
                ease: "linear",
              }}
            />
          </div>

          {/* Mobile vertical connecting line (draws top to bottom over 2s, hitting each badge in sync) */}
          <div className="md:hidden absolute top-10 bottom-10 left-[51px] w-[2px] bg-[#1F4633]/12 z-0 overflow-hidden" aria-hidden="true">
            <motion.div
              className="w-full h-full bg-[#1F4633]/45 origin-top"
              initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
              animate={{ scaleY: revealed ? 1 : 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 2.0,
                ease: "linear",
              }}
            />
          </div>

          {process.steps.map((step: StepItem, idx: number) => (
            <motion.div
              key={step.step}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion ? 0 : idx * 0.5,
                ease: EASE_OUT_EXPO,
              }}
              className="relative z-10 flex flex-row md:flex-col items-start gap-5 md:gap-0 group bg-white/75 md:bg-transparent p-6 md:p-0 rounded-2xl md:rounded-none border md:border-none border-[#1F4633]/10"
            >
              {/* Step Number Badge */}
              <div className="w-14 h-14 shrink-0 rounded-2xl bg-[#1F4633] text-[#F7F1DB] flex items-center justify-center font-semibold text-lg md:mb-6 shadow-sm group-hover:scale-105 group-hover:shadow-md transition-transform relative z-10">
                {step.step}
              </div>

              <div>
                {/* Title */}
                <h3 className="text-xl font-semibold tracking-tight text-[#050409] mb-2 md:mb-3 group-hover:text-[#1F4633] transition-colors">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#050409]/75 leading-relaxed font-normal">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
