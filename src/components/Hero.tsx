"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteContent, ToolItem } from "@/data/content";
import { ToolIcon } from "./ToolIcon";
import { LiveHeroCard } from "./LiveHeroCard";

// Smooth easing curves for choreography
function easeOutCubic(x: number): number {
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutCubic(x: number): number {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function clamp01(x: number): number {
  return Math.max(0, Math.min(1, x));
}

// Keep current tools in high-contrast brand order (accurate official logos in brand colours)
const DESKTOP_TOOL_IDS = [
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

// Fewer tools for the smaller mobile ellipse
const MOBILE_TOOL_IDS = [
  "clay",
  "hubspot",
  "instantly",
  "claude",
  "n8n",
  "apollo",
  "google-sheets",
  "salesforce",
  "slack",
  "openai",
];

interface ConnectorLines {
  width: number;
  height: number;
  leftPath: string;
  leftStart: { x: number; y: number };
  leftEnd: { x: number; y: number };
  rightPath: string;
  rightStart: { x: number; y: number };
  rightEnd: { x: number; y: number };
}

export function Hero() {
  const { hero, tools } = siteContent;
  const shouldReduceMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const leftCardWrapRef = useRef<HTMLDivElement>(null);
  const rightCardWrapRef = useRef<HTMLDivElement>(null);
  const ringAnchorRef = useRef<HTMLDivElement>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [dims, setDims] = useState({
    rx: 460,
    ry: 228,
    tileSize: 50,
    gapOffset: 54,
    rowWidth: 740,
  });
  const [connectors, setConnectors] = useState<ConnectorLines | null>(null);

  // Refs for smooth 60fps imperative DOM updates during the choreographed timeline
  const roleRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const ellipseRef = useRef<SVGEllipseElement>(null);
  const subBlockRef = useRef<HTMLDivElement>(null);
  const mobileSubBlockRef = useRef<HTMLDivElement>(null);
  const bottomDesktopRef = useRef<HTMLDivElement>(null);
  const bottomMobileRef = useRef<HTMLDivElement>(null);
  const connectorSvgRef = useRef<SVGSVGElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const desktopTools: ToolItem[] = DESKTOP_TOOL_IDS.map((id) =>
    tools.find((t) => t.id === id)
  ).filter((t): t is ToolItem => Boolean(t));

  const mobileTools: ToolItem[] = MOBILE_TOOL_IDS.map((id) =>
    tools.find((t) => t.id === id)
  ).filter((t): t is ToolItem => Boolean(t));

  const activeTools = isMobile ? mobileTools : desktopTools;
  const activeCount = activeTools.length;

  // Keep latest layout geometry inside a ref so rAF loop never restarts unnecessarily
  const dimsRef = useRef(dims);
  dimsRef.current = dims;
  const isMobileRef = useRef(isMobile);
  isMobileRef.current = isMobile;
  const activeCountRef = useRef(activeCount);
  activeCountRef.current = activeCount;

  // Compute responsive ellipse geometry so whole hero fits cleanly in 1366x768 without clipping
  const computeLayout = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const mobile = vw < 768;
    setIsMobile(mobile);

    if (mobile) {
      const tileSize = vw < 390 ? 34 : 38;
      const rx = Math.min(vw * 0.43, 188);
      const ry = Math.min(vw * 0.4, 166);
      setDims({
        rx,
        ry,
        tileSize,
        gapOffset: 64,
        rowWidth: Math.min(vw - 64, 240),
      });
    } else {
      // Available vertical height inside viewport below navbar (~74px)
      const availH = Math.max(540, vh - 74);
      const tileSize = vw >= 1440 ? 50 : vw >= 1200 ? 46 : 42;
      const tileHalf = tileSize / 2;

      // Reserve vertical space for bottom cards while keeping generous clearance above role line
      // so the entire ellipse + bottom cards fit cleanly on 1366x768 with zero clipping
      const bottomBandReserve = vh <= 800 ? 168 : 156;
      const maxRy = Math.max(182, Math.min(252, (availH - bottomBandReserve) / 2 - tileHalf));
      const maxRx = Math.max(360, Math.min(540, vw * 0.4));

      // Keep wide graceful ellipse proportion while respecting available width
      const ry = Math.round(maxRy);
      const rx = Math.round(Math.min(maxRx, ry * 2.15));

      // Fit all 16 cards in a neat horizontal row during the opening gap
      const rowWidth = Math.round(Math.min(vw - 120, Math.max(660, rx * 1.6)));

      setDims({
        rx,
        ry,
        tileSize,
        gapOffset: 54,
        rowWidth,
      });
    }
  }, []);

  useEffect(() => {
    computeLayout();
    window.addEventListener("resize", computeLayout);
    return () => window.removeEventListener("resize", computeLayout);
  }, [computeLayout]);

  // Measure and draw thin SVG connector lines from both bottom cards to the ellipse ring
  const updateConnectors = useCallback(() => {
    if (
      !sectionRef.current ||
      !ringAnchorRef.current ||
      !leftCardWrapRef.current ||
      !rightCardWrapRef.current ||
      window.innerWidth < 768
    ) {
      setConnectors(null);
      return;
    }

    const secRect = sectionRef.current.getBoundingClientRect();
    const ringRect = ringAnchorRef.current.getBoundingClientRect();
    const leftRect = leftCardWrapRef.current.getBoundingClientRect();
    const rightRect = rightCardWrapRef.current.getBoundingClientRect();

    const cx = ringRect.left + ringRect.width / 2 - secRect.left;
    const cy = ringRect.top + ringRect.height / 2 - secRect.top;
    const { rx, ry } = dimsRef.current;

    // Attach symmetrically to lower-left and lower-right points of the ellipse track
    const leftAngle = (140 * Math.PI) / 180;
    const rightAngle = (40 * Math.PI) / 180;

    const leftEnd = {
      x: cx + rx * Math.cos(leftAngle),
      y: cy + ry * Math.sin(leftAngle),
    };
    const rightEnd = {
      x: cx + rx * Math.cos(rightAngle),
      y: cy + ry * Math.sin(rightAngle),
    };

    const leftStart = {
      x: leftRect.right - secRect.left - 34,
      y: leftRect.top - secRect.top,
    };
    const rightStart = {
      x: rightRect.left - secRect.left + 34,
      y: rightRect.top - secRect.top,
    };

    // Smooth symmetric curves directly from top edge of each card up to the ellipse
    const leftPath = `M ${leftStart.x} ${leftStart.y} C ${leftStart.x} ${leftStart.y - 36}, ${leftEnd.x} ${leftEnd.y + 38}, ${leftEnd.x} ${leftEnd.y}`;
    const rightPath = `M ${rightStart.x} ${rightStart.y} C ${rightStart.x} ${rightStart.y - 36}, ${rightEnd.x} ${rightEnd.y + 38}, ${rightEnd.x} ${rightEnd.y}`;

    setConnectors({
      width: secRect.width,
      height: secRect.height,
      leftPath,
      leftStart,
      leftEnd,
      rightPath,
      rightStart,
      rightEnd,
    });
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(updateConnectors);
    window.addEventListener("resize", updateConnectors);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", updateConnectors);
    };
  }, [dims, isMobile, updateConnectors]);

  // Apply frame state directly for zero-jank choreography
  const applyFrame = useCallback((elapsed: number, orbitAngle: number) => {
    const { rx, ry, gapOffset, rowWidth } = dimsRef.current;
    const mobile = isMobileRef.current;
    const count = activeCountRef.current;

    // 1. Headline split and close-up
    // Desktop stays unchanged (0.56–1.12s open, 1.82–2.66s close).
    // Mobile opens first (0.35–0.85s) to full gap BEFORE any logo appears, keeps logos inside
    // while visible, fades them out at the row, fades them in on the ring, then closes lines (2.05–2.55s).
    const roleFadeT = easeOutCubic(clamp01(elapsed / 0.45));
    const openT = mobile
      ? easeInOutCubic(clamp01((elapsed - 0.35) / 0.5))
      : easeInOutCubic(clamp01((elapsed - 0.56) / 0.56));
    const closeT = mobile
      ? easeInOutCubic(clamp01((elapsed - 2.05) / 0.5))
      : easeInOutCubic(clamp01((elapsed - 1.82) / 0.84));
    const gap = gapOffset * (openT - closeT);
    const settleLiftT = easeInOutCubic(clamp01((elapsed - 2.31) / 0.42));
    const settleShift = mobile ? 0 : -28 * settleLiftT;

    if (roleRef.current) {
      roleRef.current.style.opacity = String(roleFadeT);
      roleRef.current.style.transform = `translate3d(0, ${-gap + settleShift}px, 0)`;
    }
    if (line1Ref.current) {
      line1Ref.current.style.transform = `translate3d(0, ${-gap + settleShift}px, 0)`;
    }
    if (line2Ref.current) {
      line2Ref.current.style.transform = `translate3d(0, ${gap + settleShift}px, 0)`;
    }

    // 2. Thin ellipse track fades in as cards move/appear on the ring
    const ellipseOpacity = mobile
      ? easeOutCubic(clamp01((elapsed - 1.98) / 0.5)) * 0.18
      : easeOutCubic(clamp01((elapsed - 1.82) / 0.7)) * 0.18;
    if (ellipseRef.current) {
      ellipseRef.current.style.opacity = String(ellipseOpacity);
    }

    // 3. Tool cards
    const spreadT = easeInOutCubic(clamp01((elapsed - 1.82) / 0.84));
    const staggerSpan = mobile
      ? count > 1
        ? 0.65 / (count - 1)
        : 0
      : count > 1
        ? 0.98 / (count - 1)
        : 0;

    // On mobile, compute the exact center seam between line 1 and line 2 relative to ring center
    // so both logo rows sit perfectly centered inside the headline gap on every phone width.
    let mobileSeamY = 22;
    if (mobile && ringAnchorRef.current && line1Ref.current) {
      const copyParent = line1Ref.current.closest("div");
      if (copyParent) {
        const ringH = ringAnchorRef.current.offsetHeight;
        const copyTop = copyParent.offsetTop;
        const h1 = line1Ref.current.closest("h1");
        if (h1) {
          mobileSeamY = copyTop + h1.offsetTop + line1Ref.current.offsetHeight - ringH / 2;
        }
      }
    }

    const mobileRowOutT = easeInOutCubic(clamp01((elapsed - 1.72) / 0.24));
    const mobileRingInStart = 2.0;

    for (let i = 0; i < count; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;

      // Target ellipse position (starts evenly spaced, then orbits smoothly upright)
      const baseAngle = (i / count) * Math.PI * 2 - Math.PI / 2;
      const angle = baseAngle + orbitAngle;
      const ellX = rx * Math.cos(angle);
      const ellY = ry * Math.sin(angle);

      if (mobile) {
        // Neat 2 rows of 5 centered on exact seam between headline lines
        const perRow = 5;
        const col = i % perRow;
        const row = Math.floor(i / perRow);
        const colSpacing = rowWidth / (perRow - 1);
        const rowSpacing = dimsRef.current.tileSize * 0.8 + 10; // tile (scaled 0.8) + 10px gap
        const rowX = -rowWidth / 2 + col * colSpacing;
        const rowY = mobileSeamY + (row - 0.5) * rowSpacing;

        if (elapsed < 1.98) {
          // Phase A: Appear strictly inside opened gap, then fade out right at the row position (never crossing text)
          const appearStart = 0.88 + i * staggerSpan;
          const appearT = easeOutCubic(clamp01((elapsed - appearStart) / 0.2));
          const opacity = appearT * (1 - mobileRowOutT);
          const scale = (0.76 + 0.24 * appearT) * 0.8;
          el.style.opacity = String(opacity);
          el.style.transform = `translate3d(${rowX}px, ${rowY}px, 0) translate(-50%, -50%) scale(${scale})`;
        } else {
          // Phase B: Fade in directly at final ellipse ring positions (never crosses text!)
          const ringInStart = mobileRingInStart + i * 0.032;
          const ringInT = easeOutCubic(clamp01((elapsed - ringInStart) / 0.28));
          const scale = 0.82 + 0.18 * ringInT;
          el.style.opacity = String(ringInT);
          el.style.transform = `translate3d(${ellX}px, ${ellY}px, 0) translate(-50%, -50%) scale(${scale})`;
        }
      } else {
        // Desktop animation unchanged
        const appearStart = 0.77 + i * staggerSpan;
        const appearT = easeOutCubic(clamp01((elapsed - appearStart) / 0.22));
        const colSpacing = count > 1 ? rowWidth / (count - 1) : 0;
        const rowX = -rowWidth / 2 + i * colSpacing;
        const rowY = 0;

        const x = rowX + (ellX - rowX) * spreadT;
        const y = rowY + (ellY - rowY) * spreadT;

        const rowScale = 0.82;
        const targetScale = rowScale + (1 - rowScale) * spreadT;
        const scale = (0.72 + 0.28 * appearT) * targetScale;

        el.style.opacity = String(appearT);
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
      }
    }

    // 4. After ~2.45s: subheadline, "See my work" link, bottom cards, and connector lines fade in
    const revealT = easeOutCubic(clamp01((elapsed - 2.45) / 0.45));
    const revealTransform = `translate3d(0, ${(1 - revealT) * 10}px, 0)`;

    if (subBlockRef.current) {
      subBlockRef.current.style.opacity = String(revealT);
      subBlockRef.current.style.transform = `translate3d(-50%, ${(1 - revealT) * 10}px, 0)`;
      subBlockRef.current.style.pointerEvents = revealT > 0.2 ? "auto" : "none";
    }
    if (mobileSubBlockRef.current) {
      mobileSubBlockRef.current.style.opacity = String(revealT);
      mobileSubBlockRef.current.style.transform = revealTransform;
      mobileSubBlockRef.current.style.pointerEvents = revealT > 0.2 ? "auto" : "none";
    }
    if (bottomDesktopRef.current) {
      bottomDesktopRef.current.style.opacity = String(revealT);
      bottomDesktopRef.current.style.transform = revealTransform;
    }
    if (bottomMobileRef.current) {
      bottomMobileRef.current.style.opacity = String(revealT);
      bottomMobileRef.current.style.transform = revealTransform;
    }
    if (connectorSvgRef.current) {
      connectorSvgRef.current.style.opacity = String(revealT);
    }
  }, []);

  // Main animation controller — respects prefers-reduced-motion immediately
  useEffect(() => {
    if (shouldReduceMotion) {
      applyFrame(10, 0);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();
    // ~30% faster continuous clockwise turn (~80 seconds per full orbit)
    const radPerSec = (Math.PI * 2) / 80;

    const tick = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const orbitAngle = elapsed > 2.66 ? (elapsed - 2.66) * radPerSec : 0;
      applyFrame(elapsed, orbitAngle);
      rafId = requestAnimationFrame(tick);
    };

    applyFrame(0, 0);
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [shouldReduceMotion, applyFrame, activeCount]);

  // Works with your stack mini-card component
  const renderWorksWithCard = (compact = false) => (
    <div
      className={`${
        compact ? "w-full" : "w-[312px]"
      } rounded-[20px] bg-[#FFFDF6] border border-[#1F4633]/12 px-5 py-4 shadow-[0_12px_36px_rgba(5,4,9,0.06)] select-none`}
    >
      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#1F4633]/10">
        <span className="text-[13px] font-semibold tracking-[-0.01em] text-[#050409] whitespace-nowrap">
          Works with your stack
        </span>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {hero.worksWithTools.map((id) => (
            <div
              key={id}
              title={id.toUpperCase()}
              className="w-8 h-8 rounded-lg bg-white border border-[#1F4633]/10 shadow-[0_2px_6px_rgba(5,4,9,0.04)] flex items-center justify-center p-1.5 flex-shrink-0"
            >
              <ToolIcon id={id} className="w-full h-full object-contain" />
            </div>
          ))}
        </div>
        <span className="text-[12px] font-medium text-[#1F4633] leading-tight text-right">
          {hero.worksWithSuffix}
        </span>
      </div>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[calc(100svh-74px)] md:h-[calc(100svh-74px)] md:min-h-[600px] md:max-h-[960px] flex flex-col justify-between items-center bg-[#F7F1DB] text-[#050409] overflow-x-clip px-5 sm:px-8 pt-3 pb-6 md:pb-4"
    >
      {/* Subtle thin connector lines from bottom cards to ellipse ring (Desktop only) */}
      {connectors && (
        <svg
          ref={connectorSvgRef}
          width={connectors.width}
          height={connectors.height}
          viewBox={`0 0 ${connectors.width} ${connectors.height}`}
          className="hidden md:block absolute inset-0 pointer-events-none z-[1]"
          style={{ opacity: shouldReduceMotion ? 1 : 0 }}
          aria-hidden="true"
        >
          <path
            d={connectors.leftPath}
            fill="none"
            stroke="#1F4633"
            strokeOpacity="0.22"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx={connectors.leftStart.x} cy={connectors.leftStart.y} r="3" fill="#1F4633" fillOpacity="0.35" />
          <circle cx={connectors.leftEnd.x} cy={connectors.leftEnd.y} r="3" fill="#1F4633" fillOpacity="0.35" />

          <path
            d={connectors.rightPath}
            fill="none"
            stroke="#1F4633"
            strokeOpacity="0.22"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx={connectors.rightStart.x} cy={connectors.rightStart.y} r="3" fill="#1F4633" fillOpacity="0.35" />
          <circle cx={connectors.rightEnd.x} cy={connectors.rightEnd.y} r="3" fill="#1F4633" fillOpacity="0.35" />
        </svg>
      )}

      {/* Center Stage: Ellipse Tool Ring + Centered Role Line / Headline / Subheadline */}
      <div className="relative flex-1 w-full max-w-[1380px] flex flex-col items-center justify-center z-10 md:-mt-1">
        <div
          ref={ringAnchorRef}
          className="relative flex items-center justify-center"
          style={{
            width: `${dims.rx * 2 + dims.tileSize}px`,
            height: `${dims.ry * 2 + dims.tileSize}px`,
            maxWidth: "100%",
          }}
        >
          {/* Thin Ellipse Track (#1F4633 at low opacity) */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
            viewBox={`${-(dims.rx + dims.tileSize / 2)} ${-(dims.ry + dims.tileSize / 2)} ${dims.rx * 2 + dims.tileSize} ${dims.ry * 2 + dims.tileSize}`}
            aria-hidden="true"
          >
            <ellipse
              ref={ellipseRef}
              cx="0"
              cy="0"
              rx={dims.rx}
              ry={dims.ry}
              fill="none"
              stroke="#1F4633"
              strokeWidth="1.25"
              style={{ opacity: shouldReduceMotion ? 0.18 : 0 }}
            />
          </svg>

          {/* Tool Cards Layer (always upright; positioned along row -> ellipse -> slow orbit) */}
          <div className="absolute inset-0 pointer-events-none z-20" aria-hidden="true">
            {activeTools.map((tool, index) => (
              <div
                key={tool.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                title={tool.name}
                className="absolute top-1/2 left-1/2 rounded-[12px] md:rounded-[14px] bg-[#FFFDF6] border border-[#1F4633]/10 shadow-[0_8px_22px_rgba(5,4,9,0.08)] flex items-center justify-center p-2 md:p-2.5 will-change-transform"
                style={{
                  width: `${dims.tileSize}px`,
                  height: `${dims.tileSize}px`,
                  opacity: shouldReduceMotion ? 1 : 0,
                }}
              >
                <ToolIcon id={tool.id} className="w-full h-full object-contain" alt={tool.name} />
              </div>
            ))}
          </div>

          {/* Centered Copy Block inside the Ellipse */}
          <div className="relative z-10 flex flex-col items-center text-center px-3">
            {/* Role line — Geist Mono eyebrow for crisp technical contrast above Inter Tight headline */}
            <p
              ref={roleRef}
              className="font-mono font-medium uppercase text-[#1F4633] tracking-[0.16em] leading-[1.35] mb-4 md:mb-3.5 text-[11.5px] min-[390px]:text-[12px] md:text-[13.5px] will-change-transform"
              style={{
                opacity: shouldReduceMotion ? 1 : 0,
              }}
            >
              <span className="hidden md:inline whitespace-nowrap">
                AI AUTOMATION &amp; GTM ENGINEER
              </span>
              <span className="block md:hidden">AI AUTOMATION &amp;</span>
              <span className="block md:hidden">GTM ENGINEER</span>
            </p>

            {/* Two-line Headline (Inter Tight 600, -0.035em tracking) */}
            <h1
              className="font-semibold tracking-[-0.035em] leading-[1.04] text-center"
              style={{
                fontWeight: 600,
                fontSize: isMobile
                  ? "clamp(22px, 6.2vw, 29px)"
                  : "clamp(36px, 3.85vw, 56px)",
              }}
            >
              <span
                ref={line1Ref}
                className="block text-[#050409] whitespace-nowrap will-change-transform"
              >
                I build the systems
              </span>
              <span
                ref={line2Ref}
                className="block text-[#1F4633] whitespace-nowrap will-change-transform"
              >
                that fill your pipeline.
              </span>
            </h1>

            {/* Desktop Subheadline & Single Text Link (unchanged) */}
            <div
              ref={subBlockRef}
              className="hidden md:flex absolute left-1/2 flex-col items-center w-[440px]"
              style={{
                top: "calc(100% - 14px)",
                transform: "translate3d(-50%, 0, 0)",
                opacity: shouldReduceMotion ? 1 : 0,
              }}
            >
              <p className="text-[15.5px] font-normal leading-[1.52] text-[#050409]/72 text-center">
                {hero.subline}
              </p>

              <div className="flex items-center justify-center gap-6 mt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center min-h-[42px] px-6 rounded-full bg-[#1F4633] hover:bg-[#153324] text-[#F7F1DB] text-[14px] font-medium whitespace-nowrap shadow-sm transition-colors active:scale-95"
                >
                  About me
                </Link>

                <Link
                  href={hero.ctaSecondary.href}
                  className="group inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#1F4633] hover:text-[#050409] underline underline-offset-[5px] decoration-[#1F4633]/35 hover:decoration-[#050409] whitespace-nowrap transition-colors"
                >
                  <span>{hero.ctaSecondary.label}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Subheadline + "About me" pill button + "See my work" link (visible above fold) */}
        <div
          ref={mobileSubBlockRef}
          className="flex md:hidden flex-col items-center text-center w-full max-w-[336px] mt-4 px-2"
          style={{ opacity: shouldReduceMotion ? 1 : 0 }}
        >
          <p className="text-[13.5px] font-normal leading-[1.5] text-[#050409]/75 text-center">
            {hero.subline}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 mt-4">
            <Link
              href="/about"
              className="inline-flex items-center justify-center min-h-[42px] px-6 rounded-full bg-[#1F4633] hover:bg-[#153324] text-[#F7F1DB] text-[14px] font-medium whitespace-nowrap shadow-sm transition-colors active:scale-95"
            >
              About me
            </Link>

            <Link
              href={hero.ctaSecondary.href}
              className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1F4633] hover:text-[#050409] underline underline-offset-[5px] decoration-[#1F4633]/35 hover:decoration-[#050409] whitespace-nowrap transition-colors"
            >
              <span>{hero.ctaSecondary.label}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop Bottom Cards (positioned in lower-left & lower-right with connector lines) */}
      <div
        ref={bottomDesktopRef}
        className="hidden md:flex w-full max-w-[1380px] items-end justify-between z-20 pointer-events-auto"
        style={{ opacity: shouldReduceMotion ? 1 : 0 }}
      >
        <div ref={leftCardWrapRef}>
          <LiveHeroCard />
        </div>
        <div ref={rightCardWrapRef}>{renderWorksWithCard(false)}</div>
      </div>

      {/* Mobile Bottom Cards (stacked cleanly below the smaller ring) */}
      <div
        ref={bottomMobileRef}
        className="flex md:hidden flex-col items-center gap-3 w-full max-w-[380px] mt-5 z-20"
        style={{ opacity: shouldReduceMotion ? 1 : 0 }}
      >
        <div className="flex flex-col items-center" aria-hidden="true">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1F4633]/35" />
          <span className="w-px h-7 bg-[#1F4633]/22" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#1F4633]/35" />
        </div>
        <LiveHeroCard />
        {renderWorksWithCard(true)}
      </div>
    </section>
  );
}
