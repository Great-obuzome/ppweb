"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { siteContent, ToolItem } from "@/data/content";
import { ToolIcon } from "./ToolIcon";
import { WorkflowCanvas } from "./WorkflowCanvas";
import { LiveHeroCard } from "./LiveHeroCard";
import { DraggableRingTile } from "./DraggableRingTile";
import { ArrowUpRight } from "lucide-react";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { hero, tools } = siteContent;
  const shouldReduceMotion = useReducedMotion();

  // Intro animation states (once per session)
  const [isFirstVisit, setIsFirstVisit] = useState(false);
  const [showIntroSplash, setShowIntroSplash] = useState(false);
  const [rotationReady, setRotationReady] = useState(false);
  const [mobileRotationReady, setMobileRotationReady] = useState(false);

  // Desktop ring states
  const [isPaused, setIsPaused] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
  const [hasDragged, setHasDragged] = useState(false);
  const [isDraggingTile, setIsDraggingTile] = useState(false);
  const hoveredToolRef = useRef<string | null>(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [ringSize, setRingSize] = useState(640);
  const containerRef = useRef<HTMLDivElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const [contentScale, setContentScale] = useState(1);

  // Mobile ring states
  const [mobileRingDiameter, setMobileRingDiameter] = useState(360);
  const [mobileHeadlineFontSize, setMobileHeadlineFontSize] = useState(26);
  const mobileTextRef = useRef<HTMLDivElement>(null);

  // Session intro animation initialization (Step 1 -> Step 2 -> Step 3)
  useEffect(() => {
    if (shouldReduceMotion) {
      setRotationReady(true);
      setMobileRotationReady(true);
      return;
    }

    let first = false;
    try {
      const stored = sessionStorage.getItem("upbynature_intro_seen");
      if (!stored) {
        first = true;
        sessionStorage.setItem("upbynature_intro_seen", "1");
      }
    } catch {
      first = false;
    }

    setIsFirstVisit(first);

    if (first) {
      // Step 1: Cream splash screen for 500ms
      setShowIntroSplash(true);
      const splashTimer = setTimeout(() => {
        setShowIntroSplash(false);
      }, 500);

      // Step 3: Tiles land by ~1.4s, then rotation begins
      const rotTimer = setTimeout(() => {
        setRotationReady(true);
        setMobileRotationReady(true);
      }, 1450);

      return () => {
        clearTimeout(splashTimer);
        clearTimeout(rotTimer);
      };
    } else {
      // Returning in session: skip Step 1 splash
      const rotTimer = setTimeout(() => {
        setRotationReady(true);
        setMobileRotationReady(true);
      }, 850);
      return () => clearTimeout(rotTimer);
    }
  }, [shouldReduceMotion]);

  // Check if pointer is released inside the central text safe zone on desktop
  const checkInsideSafeZone = (clientX: number, clientY: number) => {
    if (!textBlockRef.current) return false;
    const rect = textBlockRef.current.getBoundingClientRect();
    return (
      clientX >= rect.left - 20 &&
      clientX <= rect.right + 20 &&
      clientY >= rect.top - 20 &&
      clientY <= rect.bottom + 20
    );
  };

  // Responsive desktop ring dimension: clamp(520px, min(62vw, 86vh), 780px)
  useEffect(() => {
    const handleResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Desktop ring resize
      if (vw >= 768) {
        const computed = Math.min(vw * 0.62, vh * 0.86);
        const maxVerticalFit = vh - 116;
        const target = Math.min(computed, maxVerticalFit > 520 ? maxVerticalFit : Math.max(520, maxVerticalFit));
        const clamped = Math.max(520, Math.min(target, 780));
        setRingSize(clamped);
      }

      // Mobile ring resize: diameter min(94vw, 440px)
      const mobDiameter = Math.min(vw * 0.94, 440);
      setMobileRingDiameter(mobDiameter);

      // Mobile safe clearance calculation:
      // Inner edge of tiles = (diameter - 42) / 2 - 21
      const mobRadius = (mobDiameter - 42) / 2;
      const innerTileEdge = mobRadius - 21;
      const safeRadius = innerTileEdge - 20; // 20px clearance minimum

      // Base desired font size clamp(24px, 7vw, 30px)
      let calculatedFs = Math.min(30, Math.max(24, vw * 0.07));
      if (safeRadius < 114) {
        calculatedFs = 22; // reduce down to minimum of 22px
      } else if (safeRadius < 124) {
        calculatedFs = 24;
      }
      setMobileHeadlineFontSize(calculatedFs);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Bounding-box collision check on desktop text block
  useEffect(() => {
    if (!textBlockRef.current) return;
    const rect = textBlockRef.current.getBoundingClientRect();
    const radius = (ringSize - 58) / 2;
    const safeRadius = radius - 29 - 24;
    const halfH = rect.height / 2;
    const halfW = rect.width / 2;
    const cornerDist = Math.sqrt(halfW * halfW + halfH * halfH);

    if (cornerDist > safeRadius || halfH > safeRadius - 10) {
      const neededScale = (safeRadius - 8) / Math.max(halfH + 10, cornerDist);
      const target = Math.max(0.78, Number(neededScale.toFixed(2)));
      setContentScale((prev) => (Math.abs(prev - target) > 0.02 ? target : prev));
    } else {
      setContentScale((prev) => (prev !== 1 ? 1 : prev));
    }
  }, [ringSize]);

  // Subtle mouse-parallax on desktop
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: x * 8, y: y * 8 });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  // Color-alternated list of 16 tools around desktop ring
  const desktopOrderedToolIds = [
    "clay",
    "hubspot",
    "instantly",
    "claude",
    "salesforce",
    "zapier",
    "n8n",
    "google-sheets",
    "smartlead",
    "apollo",
    "make",
    "slack",
    "metabase",
    "openai",
    "linkedin-sales-nav",
    "notion",
  ];

  const desktopRingTools: ToolItem[] = desktopOrderedToolIds
    .map((id) => tools.find((t) => t.id === id))
    .filter((t): t is ToolItem => Boolean(t));

  const totalDesktopTiles = desktopRingTools.length;
  const baseTileSize = 58;
  const desktopRadius = (ringSize - baseTileSize) / 2;

  // 13 color-alternated tools around mobile ring (12-14 tiles, no similar colors adjacent)
  const mobileOrderedToolIds = [
    "clay",          // purple/indigo
    "hubspot",       // orange
    "instantly",     // electric blue
    "claude",        // terracotta
    "salesforce",    // light blue
    "zapier",        // vermilion
    "google-sheets", // green
    "n8n",           // coral/pink
    "apollo",        // yellow/black
    "smartlead",     // violet
    "slack",         // multi-color
    "openai",        // emerald/black
    "make",          // purple
  ];

  const mobileRingTools: ToolItem[] = mobileOrderedToolIds
    .map((id) => tools.find((t) => t.id === id))
    .filter((t): t is ToolItem => Boolean(t));

  const totalMobileTiles = mobileRingTools.length;
  const mobileRadius = (mobileRingDiameter - 42) / 2;
  const mobileSafeDiameter = (mobileRadius - 21 - 20) * 2; // R_inner - 20px clearance

  // Intro Step 2 delay (after Step 1 splash completes)
  const introStep2Delay = shouldReduceMotion ? 0 : isFirstVisit ? 0.5 : 0;
  const introStep3BaseDelay = shouldReduceMotion ? 0 : isFirstVisit ? 0.75 : 0.25;

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        minHeight: "100svh",
      }}
      className="relative w-full flex flex-col justify-between items-center select-none bg-[#F7F1DB] overflow-hidden"
    >
      {/* ================================================================= */}
      {/* INTRO ANIMATION STEP 1: Cream overlay with icon logo (0 - 500ms) */}
      {/* ================================================================= */}
      <AnimatePresence>
        {showIntroSplash && !shouldReduceMotion && (
          <motion.div
            id="hero-intro-splash"
            key="hero-intro-splash"
            className="fixed inset-0 z-[100] bg-[#F7F1DB] flex items-center justify-center pointer-events-none"
            initial={{ opacity: 1 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.5,
              times: [0, 0.25, 0.75, 1],
              ease: "easeInOut",
            }}
          >
            <motion.span
              className="w-[36px] h-[48px] flex-shrink-0"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: [0.9, 1, 1, 0.96], opacity: [0, 1, 1, 0] }}
              transition={{
                duration: 0.5,
                times: [0, 0.25, 0.75, 1],
                ease: "easeInOut",
              }}
              style={{
                backgroundColor: "#1F4633",
                WebkitMaskImage: "url(/images/monogram-mask.png)",
                maskImage: "url(/images/monogram-mask.png)",
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
              }}
              aria-hidden="true"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Workflow Background Canvas */}
      <WorkflowCanvas />

      {/* ================================================================= */}
      {/* DESKTOP HERO (768px and wider) — Preserved exact desktop layout   */}
      {/* ================================================================= */}
      <div className="hidden md:flex flex-col justify-between items-center w-full min-h-[calc(100vh-5rem)] px-6 z-10">
        <div className="w-full h-1" />

        {/* Center Stage: Desktop Ring & Center-Aligned Text Block */}
        <div className="relative w-full max-w-7xl flex-1 flex items-center justify-center py-2 my-auto">
          <div className="relative flex items-center justify-center">

            {/* Desktop Ring Orbit */}
            <div
              className="absolute top-1/2 left-1/2 pointer-events-none transition-transform duration-500 ease-out z-0"
              style={{
                transform: `translate(calc(-50% + ${mouseOffset.x}px), calc(-50% + ${mouseOffset.y}px))`,
                width: `${ringSize}px`,
                height: `${ringSize}px`,
              }}
            >
              {/* Orbit track */}
              <motion.div
                className="absolute inset-0 rounded-full border border-[#1F4633]/12 pointer-events-none"
                style={{
                  width: "100%",
                  height: "100%",
                  aspectRatio: "1 / 1",
                }}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: shouldReduceMotion ? 0.2 : 0.6,
                  delay: shouldReduceMotion ? 0 : introStep3BaseDelay,
                  ease: EASE_OUT_EXPO,
                }}
                suppressHydrationWarning
              />

              {/* Rotating Circle Orbit Layer */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  animationName: rotationReady ? "orbitRotate" : "none",
                  animationDuration: "90s",
                  animationTimingFunction: "linear",
                  animationIterationCount: "infinite",
                  animationPlayState: isPaused ? "paused" : "running",
                }}
              >
                {desktopRingTools.map((tool: ToolItem, index: number) => {
                  const angleDeg = (index / totalDesktopTiles) * 360;
                  const angleRad = (angleDeg * Math.PI) / 180;
                  const x = desktopRadius * Math.cos(angleRad);
                  const y = desktopRadius * Math.sin(angleRad);
                  const sizePx = 54 + (index % 3) * 4;

                  const angleClockwiseFromTop = (angleDeg + 90) % 360;
                  const orderRank = Math.round(angleClockwiseFromTop / (360 / totalDesktopTiles));
                  const tileDelay = introStep3BaseDelay + orderRank * 0.045;

                  return (
                    <DraggableRingTile
                      key={tool.id}
                      tool={tool}
                      index={index}
                      x={x}
                      y={y}
                      sizePx={sizePx}
                      tileDelay={tileDelay}
                      rotationReady={rotationReady}
                      isPaused={isPaused}
                      shouldReduceMotion={Boolean(shouldReduceMotion)}
                      activeTooltip={activeTooltip}
                      onTileHover={(hovered, toolName) => {
                        hoveredToolRef.current = toolName;
                        if (!isDraggingTile) {
                          setIsPaused(hovered);
                          setActiveTooltip(toolName);
                        }
                      }}
                      onTileDragStart={() => {
                        setIsDraggingTile(true);
                        setIsPaused(true);
                        setHasDragged(true);
                        setActiveTooltip(null);
                      }}
                      onTileDragEnd={() => {
                        setIsDraggingTile(false);
                        setTimeout(() => {
                          if (!hoveredToolRef.current) {
                            setIsPaused(false);
                          }
                        }, 400);
                      }}
                      checkInsideSafeZone={checkInsideSafeZone}
                    />
                  );
                })}
              </div>
            </div>

            {/* Desktop Center Text Block with Blur-to-Sharpen intro */}
            <motion.div
              ref={textBlockRef}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, filter: "blur(12px)" }
              }
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{
                duration: shouldReduceMotion ? 0.2 : 0.6,
                delay: introStep2Delay,
                ease: EASE_OUT_EXPO,
              }}
              className="relative z-10 text-center flex flex-col items-center px-4"
              style={{
                transform: contentScale < 1 ? `scale(${contentScale})` : undefined,
                transformOrigin: "center center",
              }}
            >
              {/* Desktop Headline (Weight 700 via --hero-weight) */}
              <h1
                className="tracking-tight leading-[1.12] text-center"
                style={{
                  fontWeight: "var(--hero-weight, 700)",
                  fontSize: `clamp(24px, ${ringSize * 0.076}px, 50px)`,
                  maxWidth: `min(${ringSize * 0.72}px, 500px)`,
                  marginBottom: ringSize < 560 ? "8px" : "14px",
                }}
              >
                <span className="block overflow-hidden">
                  <span className="block text-[#050409]">
                    I build the systems
                  </span>
                </span>

                <span className="block overflow-hidden">
                  <span className="inline-block text-[#050409]">
                    that&nbsp;
                  </span>
                  <span
                    className="inline-block text-[#1F4633]"
                    style={{
                      backgroundImage: "linear-gradient(90deg, #1F4633 0%, #2F6B4C 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      color: "#1F4633",
                    }}
                  >
                    fill your
                  </span>
                </span>

                <span className="block overflow-hidden">
                  <span
                    className="block text-[#1F4633]"
                    style={{
                      backgroundImage: "linear-gradient(90deg, #1F4633 0%, #2F6B4C 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      color: "#1F4633",
                    }}
                  >
                    pipeline.
                  </span>
                </span>
              </h1>

              {/* Sub-line */}
              <p
                className="text-[#050409]/75 font-normal leading-relaxed tracking-tight"
                style={{
                  fontSize: `clamp(12px, ${ringSize * 0.022}px, 15px)`,
                  maxWidth: `${ringSize * 0.54}px`,
                  marginBottom: ringSize < 560 ? "12px" : "18px",
                }}
              >
                {hero.subline}
              </p>

              {/* Desktop CTAs */}
              <div
                className="flex flex-row items-center justify-center gap-2.5 sm:gap-4"
                style={{
                  marginBottom: ringSize < 560 ? "10px" : "16px",
                }}
              >
                <a
                  href={hero.ctaPrimary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-4 py-2 sm:px-6 sm:py-3 rounded-full bg-[#050409] hover:bg-[#1F4633] text-[#F7F1DB] text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] transition-all duration-200 shadow-sm hover:shadow active:scale-95 flex items-center gap-1.5 sm:gap-2 whitespace-nowrap"
                >
                  <span>{hero.ctaPrimary.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href={hero.ctaSecondary.href}
                  className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#050409] hover:text-[#1F4633] transition-colors py-1 underline underline-offset-4 decoration-[#050409]/30 hover:decoration-[#1F4633] whitespace-nowrap"
                >
                  {hero.ctaSecondary.label}
                </a>
              </div>

              {/* "Built with" Row */}
              <div className="flex items-center justify-center gap-2 text-xs text-[#050409]/70 font-medium">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#050409]/80">
                  {hero.builtWithLabel}
                </span>
                <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-xs border border-[#050409]/10 px-2.5 py-1 rounded-full shadow-2xs">
                  {hero.featuredTools.map((toolId) => (
                    <div
                      key={toolId}
                      title={toolId.toUpperCase()}
                      className="w-4.5 h-4.5 rounded-md flex items-center justify-center p-0.5 hover:scale-115 transition-transform cursor-pointer"
                    >
                      <ToolIcon id={toolId} className="w-3.5 h-3.5 object-contain" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Desktop hint pill */}
              <div className="hidden md:flex justify-center mt-2.5 h-6">
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={
                    hasDragged
                      ? { opacity: 0, y: -4, pointerEvents: "none" }
                      : { opacity: 0.85, y: 0 }
                  }
                  transition={{
                    duration: hasDragged ? 0.35 : 0.6,
                    delay: hasDragged ? 0 : 1.1,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/80 backdrop-blur-xs border border-[#1F4633]/20 text-[10px] font-semibold tracking-wide text-[#1F4633] shadow-2xs select-none"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1F4633] animate-pulse" />
                  <span>Give them a push</span>
                </motion.div>
              </div>

            </motion.div>

          </div>
        </div>

        {/* Bottom Right: Works With row */}
        <div className="w-full max-w-7xl px-4 sm:px-10 pb-6 flex items-center justify-end text-xs text-[#050409]/75 select-none z-10">
          <div className="flex items-center gap-2.5 bg-white/70 backdrop-blur-xs border border-[#050409]/10 px-3.5 py-1.5 rounded-full shadow-2xs">
            <span className="text-[11px] font-medium tracking-normal text-[#050409]">
              {hero.worksWithLabel}
            </span>
            <div className="flex items-center gap-1.5">
              {hero.worksWithTools.map((id) => (
                <div
                  key={id}
                  title={id.toUpperCase()}
                  className="w-5 h-5 rounded-md flex items-center justify-center p-0.5"
                >
                  <ToolIcon id={id} className="w-3.5 h-3.5 object-contain" />
                </div>
              ))}
            </div>
            <span className="text-[11px] font-medium text-[#1F4633] ml-0.5">
              {hero.worksWithSuffix}
            </span>
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* MOBILE HERO (below 768px): True Circular Ring + Inside & Below    */}
      {/* ================================================================= */}
      <div className="md:hidden w-full min-h-[100svh] flex flex-col items-center justify-center pt-20 pb-6 px-3 z-10 relative select-none">
        
        {/* Centered Group: Ring + Elements Below the Ring */}
        <div className="flex flex-col items-center w-full my-auto">
          
          {/* Circular Ring Container */}
          <div
            className="relative flex items-center justify-center shrink-0"
            style={{
              width: `${mobileRingDiameter}px`,
              height: `${mobileRingDiameter}px`,
              maxWidth: "94vw",
              maxHeight: "94vw",
              aspectRatio: "1 / 1",
            }}
          >
            {/* Guide circle orbit track */}
            <motion.div
              className="absolute inset-0 rounded-full border border-[#1F4633]/12 pointer-events-none"
              style={{ width: "100%", height: "100%", aspectRatio: "1 / 1" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: shouldReduceMotion ? 0.2 : 0.6,
                delay: shouldReduceMotion ? 0 : introStep3BaseDelay,
                ease: EASE_OUT_EXPO,
              }}
            />

            {/* Rotating Circle Orbit Layer (80s clockwise) */}
            <div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                animationName: mobileRotationReady ? "mobileOrbitRotate" : "none",
                animationDuration: "80s",
                animationTimingFunction: "linear",
                animationIterationCount: "infinite",
              }}
            >
              {mobileRingTools.map((tool, index) => {
                const angleDeg = (index / totalMobileTiles) * 360;
                const angleRad = (angleDeg * Math.PI) / 180;
                const x = mobileRadius * Math.cos(angleRad);
                const y = mobileRadius * Math.sin(angleRad);
                const sizePx = 40 + (index % 3) * 2; // 40px, 42px, 44px

                const angleClockwiseFromTop = (angleDeg + 90) % 360;
                const orderRank = Math.round(angleClockwiseFromTop / (360 / totalMobileTiles));
                const tileDelay = introStep3BaseDelay + orderRank * 0.045;

                return (
                  <div
                    key={`mob-tile-${tool.id}`}
                    className="absolute top-1/2 left-1/2 pointer-events-none"
                    style={{
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                      width: `${sizePx}px`,
                      height: `${sizePx}px`,
                    }}
                  >
                    <motion.div
                      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: shouldReduceMotion ? 0.2 : 0.45,
                        delay: shouldReduceMotion ? 0 : tileDelay,
                        type: shouldReduceMotion ? "tween" : "spring",
                        stiffness: 140,
                        damping: 16,
                      }}
                      className="w-full h-full"
                    >
                      {/* Counter-rotation keeps logos upright */}
                      <div
                        className="w-full h-full"
                        style={{
                          animationName: mobileRotationReady ? "mobileOrbitCounterRotate" : "none",
                          animationDuration: "80s",
                          animationTimingFunction: "linear",
                          animationIterationCount: "infinite",
                        }}
                      >
                        {/* Gentle float (+/- 3px) */}
                        <div
                          className="w-full h-full rounded-[10px] bg-white border border-[#050409]/8 shadow-[0_2px_8px_rgba(5,4,9,0.08)] flex items-center justify-center p-2"
                          style={{
                            animationName: shouldReduceMotion ? "none" : "mobileTileFloat",
                            animationDuration: "4s",
                            animationTimingFunction: "ease-in-out",
                            animationIterationCount: "infinite",
                            animationDelay: `${(index * 0.25).toFixed(2)}s`,
                          }}
                        >
                          <ToolIcon id={tool.id} className="w-5 h-5 object-contain" />
                        </div>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>

            {/* TEXT INSIDE THE RING: Headline and Primary Pill Button */}
            <motion.div
              ref={mobileTextRef}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, filter: "blur(12px)" }
              }
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{
                duration: shouldReduceMotion ? 0.2 : 0.6,
                delay: introStep2Delay,
                ease: EASE_OUT_EXPO,
              }}
              className="relative z-10 text-center flex flex-col items-center px-2 pointer-events-auto"
              style={{
                maxWidth: `${mobileSafeDiameter}px`,
              }}
            >
              {/* Headline: balanced lines, weight 700 via --hero-weight, tight tracking -0.02em, line-height 1.1 */}
              <h1
                className="tracking-[-0.02em] leading-[1.1] text-center [text-wrap:balance]"
                style={{
                  fontWeight: "var(--hero-weight, 700)",
                  fontSize: `${mobileHeadlineFontSize}px`,
                  maxWidth: `${mobileSafeDiameter - 6}px`,
                  marginBottom: "12px",
                }}
              >
                <span className="text-[#050409]">
                  I build the systems that{" "}
                </span>
                <span
                  className="text-[#1F4633]"
                  style={{
                    backgroundImage: "linear-gradient(90deg, #1F4633 0%, #2F6B4C 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    color: "#1F4633",
                  }}
                >
                  fill your pipeline.
                </span>
              </h1>

              {/* Primary Pill Button: height 48px, 14px medium-weight text */}
              <a
                href={hero.ctaPrimary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="h-[48px] px-5 sm:px-6 rounded-full bg-[#050409] hover:bg-[#1F4633] text-[#F7F1DB] text-[14px] font-medium transition-all duration-200 shadow-sm hover:shadow flex items-center justify-center gap-2 max-w-[230px] whitespace-nowrap active:scale-95"
              >
                <span>Book a free discovery call</span>
                <ArrowUpRight className="w-4 h-4 text-[#F7F1DB]" />
              </a>
            </motion.div>

          </div>

          {/* TEXT BELOW THE RING (24-32px gap): Sub-line, See my work link, Built with row */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.2 : 0.6,
              delay: shouldReduceMotion ? 0 : (introStep2Delay + 0.25),
              ease: EASE_OUT_EXPO,
            }}
            className="w-full flex flex-col items-center text-center mt-6 sm:mt-7 px-4 gap-3.5 z-10"
          >
            {/* Sub-line: 16px, 70% opacity, centered, max-width 320px */}
            <p className="text-[15px] sm:text-[16px] text-[#050409]/70 leading-relaxed font-normal max-w-[320px] text-center">
              {hero.subline}
            </p>

            {/* "See my work" link */}
            <a
              href={hero.ctaSecondary.href}
              className="text-xs font-bold uppercase tracking-[0.16em] text-[#050409] hover:text-[#1F4633] transition-colors py-1 underline underline-offset-4 decoration-[#050409]/30 hover:decoration-[#1F4633]"
            >
              {hero.ctaSecondary.label}
            </a>

            {/* "Built with" row (muted, small) */}
            <div className="flex items-center justify-center gap-2 text-xs text-[#050409]/70 font-medium mt-0.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#050409]/60">
                {hero.builtWithLabel}
              </span>
              <div className="flex items-center gap-1.5 bg-white/70 border border-[#050409]/10 px-2.5 py-1 rounded-full shadow-2xs">
                {hero.featuredTools.map((toolId) => (
                  <div
                    key={`mob-built-${toolId}`}
                    className="w-4 h-4 rounded flex items-center justify-center p-0.5"
                  >
                    <ToolIcon id={toolId} className="w-3.5 h-3.5 object-contain" />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>

      </div>
      {/* Lower-left Live Hero Card (desktop only: 1280px+) */}
      <div className="hidden min-[1280px]:block absolute left-6 xl:left-12 bottom-7 z-20 pointer-events-auto">
        <LiveHeroCard />
      </div>

      {/* Orbit, Float and Mobile Keyframe Animations */}
      <style jsx global>{`
        @keyframes orbitRotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes orbitCounterRotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(-360deg);
          }
        }
        @keyframes mobileOrbitRotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes mobileOrbitCounterRotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(-360deg);
          }
        }
        @keyframes toolFloat {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-5px);
          }
        }
        @keyframes mobileTileFloat {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-3px);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          div[style*="animation: orbitRotate"],
          div[style*="animation: orbitCounterRotate"],
          div[style*="animation: mobileOrbitRotate"],
          div[style*="animation: mobileOrbitCounterRotate"],
          div[style*="animation: toolFloat"],
          div[style*="animation: mobileTileFloat"] {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
