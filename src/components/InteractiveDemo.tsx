"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { PlayCircle, Sparkles } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { Replay } from "./Replay";
import { TryItDemo } from "./TryItDemo";

type DemoTab = "replay" | "try-it";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export function InteractiveDemo() {
  const [activeTab, setActiveTab] = useState<DemoTab>("replay");
  const shouldReduceMotion = useReducedMotion();

  const headerCopy =
    activeTab === "replay"
      ? {
          eyebrow: "Interactive demo",
          lead: "WATCH A LEAD",
          accent: "BECOME A MEETING.",
          description:
            "Toggle between a step-by-step outbound replay and a live simulated Clay waterfall.",
        }
      : {
          eyebrow: "Interactive demo",
          lead: "DON'T READ ABOUT IT.",
          accent: "WATCH IT WORK.",
          description:
            "Type any company name to simulate a multi-provider waterfall enrichment table.",
        };

  return (
    <section
      id="demo"
      data-nav-theme="dark"
      className="w-full bg-[#050409] text-[#F7F1DB] pt-[var(--mobile-page-top)] pb-20 md:py-24 px-4 sm:px-6 relative overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(circle, rgba(247, 241, 219, 0.07) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
      aria-label="Interactive outbound and enrichment demos"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          theme="dark"
          eyebrow={headerCopy.eyebrow}
          lead={headerCopy.lead}
          accent={headerCopy.accent}
          description={headerCopy.description}
          bottomSpacing="mb-8 md:mb-10"
        />

        {/* Tab Switcher */}
        <div
          role="tablist"
          aria-label="Choose interactive demo"
          className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-white/[0.06] border border-white/12 mb-8 sm:mb-10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "replay"}
            aria-controls="demo-panel-replay"
            id="demo-tab-replay"
            onClick={() => setActiveTab("replay")}
            className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === "replay"
                ? "text-[#050409]"
                : "text-[#F7F1DB]/75 hover:text-[#F7F1DB]"
            }`}
          >
            {activeTab === "replay" && (
              <motion.span
                layoutId="demoActiveTab"
                className="absolute inset-0 rounded-full bg-[#8DBF9F]"
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 380, damping: 32 }
                }
              />
            )}
            <PlayCircle className="w-3.5 h-3.5 relative z-10" />
            <span className="relative z-10">Watch it run</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "try-it"}
            aria-controls="demo-panel-try-it"
            id="demo-tab-try-it"
            onClick={() => setActiveTab("try-it")}
            className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === "try-it"
                ? "text-[#050409]"
                : "text-[#F7F1DB]/75 hover:text-[#F7F1DB]"
            }`}
          >
            {activeTab === "try-it" && (
              <motion.span
                layoutId="demoActiveTab"
                className="absolute inset-0 rounded-full bg-[#8DBF9F]"
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 380, damping: 32 }
                }
              />
            )}
            <Sparkles className="w-3.5 h-3.5 relative z-10" />
            <span className="relative z-10">Try waterfall</span>
          </button>
        </div>

        {/* Active Demo Panel */}
        <AnimatePresence mode="wait">
          {activeTab === "replay" ? (
            <motion.div
              key="panel-replay"
              id="demo-panel-replay"
              role="tabpanel"
              aria-labelledby="demo-tab-replay"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            >
              <Replay embedded />
            </motion.div>
          ) : (
            <motion.div
              key="panel-try-it"
              id="demo-panel-try-it"
              role="tabpanel"
              aria-labelledby="demo-tab-try-it"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            >
              <TryItDemo embedded />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
