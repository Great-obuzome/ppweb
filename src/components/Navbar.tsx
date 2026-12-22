"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { siteContent } from "@/data/content";
import { Menu, X } from "lucide-react";

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navPillRef = useRef<HTMLElement>(null);
  const { brand, navigation } = siteContent;
  const shouldReduceMotion = useReducedMotion();

  // Fold TGI wordmark into the monogram once scrolled away from the top
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lightweight IntersectionObserver for dark bands under the navbar strip
  useEffect(() => {
    const darkElements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-nav-theme="dark"]')
    );
    const visibleDark = new Set<Element>();

    const darkObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleDark.add(entry.target);
          } else {
            visibleDark.delete(entry.target);
          }
        }
        setIsDark(visibleDark.size > 0);
      },
      {
        rootMargin: "-16px 0px -88% 0px",
        threshold: 0,
      }
    );

    darkElements.forEach((el) => darkObserver.observe(el));

    return () => {
      darkObserver.disconnect();
    };
  }, [pathname]);

  const isBookingExternal =
    navigation.ctaPrimary.href.startsWith("http://") ||
    navigation.ctaPrimary.href.startsWith("https://");

  return (
    <>
      {/* Flow Spacer preserving layout space */}
      <div className="w-full h-[68px] sm:h-[74px] pointer-events-none select-none" aria-hidden="true" />

      {/* Floating Translucent Glass Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full pt-3.5 pb-2.5 sm:pt-4 sm:pb-3 pointer-events-none transition-colors duration-200">
        <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-2 sm:gap-4 select-none">
          {/* Left: Monogram + TGI wordmark in Cormorant Garamond SemiBold (folds into logo on scroll) */}
          <div className="flex-1 pointer-events-auto flex items-center min-w-0">
            <Link
              href="/"
              aria-label="TGI — Great Obuzome"
              className="inline-flex items-center group"
            >
              {/* Interlocking Serif Monogram Icon */}
              <span
                className="w-[25px] h-[33px] sm:w-[29px] sm:h-[38px] flex-shrink-0 transition-transform duration-200 group-hover:scale-105"
                style={{
                  backgroundColor: isDark ? "#F7F1DB" : "#1F4633",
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

              {/* Folding TGI wordmark */}
              <span
                className="hidden min-[340px]:inline-flex overflow-hidden items-center"
                style={{
                  maxWidth: isScrolled ? "0px" : "96px",
                  opacity: isScrolled ? 0 : 1,
                  marginLeft: isScrolled ? "0px" : "9px",
                  transform: isScrolled
                    ? "translateX(-10px) scaleX(0.92)"
                    : "translateX(0px) scaleX(1)",
                  transformOrigin: "left center",
                  transition: shouldReduceMotion
                    ? "none"
                    : "max-width 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease, margin-left 0.4s cubic-bezier(0.22, 1, 0.36, 1), transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <span
                  className={`font-serif-brand text-[19px] sm:text-[23px] font-semibold tracking-[0.12em] uppercase leading-none whitespace-nowrap transition-colors duration-200 ${
                    isDark
                      ? "text-[#F7F1DB] group-hover:text-white"
                      : "text-[#050409] group-hover:text-[#1F4633]"
                  }`}
                >
                  TGI
                </span>
              </span>
            </Link>
          </div>

          {/* Center: Translucent Glass Floating Pill */}
          <nav
            ref={navPillRef}
            aria-label="Primary navigation"
            className="hidden md:flex items-center p-1 rounded-full text-[13px] font-medium relative pointer-events-auto transition-all duration-200 select-none glass-nav-pill"
            style={{
              backgroundColor: isDark
                ? "rgba(5, 4, 9, 0.62)"
                : "rgba(255, 253, 246, 0.72)",
              backdropFilter: "blur(18px) saturate(1.5)",
              WebkitBackdropFilter: "blur(18px) saturate(1.5)",
              border: isDark
                ? "1px solid rgba(255, 255, 255, 0.18)"
                : "1px solid rgba(31, 70, 51, 0.12)",
              boxShadow: isDark
                ? "0 8px 30px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.2)"
                : "0 8px 28px rgba(5, 4, 9, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
            }}
          >
            <div className="flex items-center gap-0.5 relative z-10">
              {navigation.links.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`relative px-4 py-1.5 rounded-full transition-colors duration-200 z-10 whitespace-nowrap ${
                      isDark
                        ? isActive
                          ? "text-[#F7F1DB] font-semibold"
                          : "text-[#F7F1DB]/75 hover:text-white"
                        : isActive
                        ? "text-[#050409] font-semibold"
                        : "text-[#050409]/70 hover:text-[#050409]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPillHighlight"
                        className="absolute inset-0 rounded-full -z-10 pointer-events-none"
                        style={{
                          backgroundColor: isDark
                            ? "rgba(255, 255, 255, 0.16)"
                            : "rgba(31, 70, 51, 0.10)",
                        }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                      />
                    )}
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Right: "Work with me" CTA button ONLY (no "Book a call") */}
          <div className="hidden md:flex flex-1 items-center justify-end pointer-events-auto">
            {isBookingExternal ? (
              <a
                href={navigation.ctaPrimary.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-[13px] font-medium px-5 py-2.5 rounded-full transition-all duration-200 shadow-sm hover:shadow active:scale-95 whitespace-nowrap ${
                  isDark
                    ? "bg-[#F7F1DB] text-[#050409] hover:bg-white"
                    : "bg-[#050409] text-[#F7F1DB] hover:bg-[#1F4633]"
                }`}
              >
                {navigation.ctaPrimary.label}
              </a>
            ) : (
              <Link
                href={navigation.ctaPrimary.href}
                className={`text-[13px] font-medium px-5 py-2.5 rounded-full transition-all duration-200 shadow-sm hover:shadow active:scale-95 whitespace-nowrap ${
                  isDark
                    ? "bg-[#F7F1DB] text-[#050409] hover:bg-white"
                    : "bg-[#050409] text-[#F7F1DB] hover:bg-[#1F4633]"
                }`}
              >
                {navigation.ctaPrimary.label}
              </Link>
            )}
          </div>

          {/* Mobile Right: Compact "Work with me" button + Menu icon */}
          <div className="flex md:hidden items-center gap-1.5 sm:gap-2 shrink-0 pointer-events-auto">
            {isBookingExternal ? (
              <a
                href={navigation.ctaPrimary.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center min-h-[40px] px-3.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-all duration-200 shadow-sm active:scale-95 ${
                  isDark
                    ? "bg-[#F7F1DB] text-[#050409] hover:bg-white"
                    : "bg-[#050409] text-[#F7F1DB] hover:bg-[#1F4633]"
                }`}
              >
                {navigation.ctaPrimary.label}
              </a>
            ) : (
              <Link
                href={navigation.ctaPrimary.href}
                className={`inline-flex items-center justify-center min-h-[40px] px-3.5 rounded-full text-[12.5px] font-medium whitespace-nowrap transition-all duration-200 shadow-sm active:scale-95 ${
                  isDark
                    ? "bg-[#F7F1DB] text-[#050409] hover:bg-white"
                    : "bg-[#050409] text-[#F7F1DB] hover:bg-[#1F4633]"
                }`}
              >
                {navigation.ctaPrimary.label}
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              className={`min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full transition-colors duration-200 ${
                isDark
                  ? "text-[#F7F1DB] hover:bg-white/10"
                  : "text-[#050409] hover:bg-[#1F4633]/10"
              }`}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Collapsed Drawer */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-x-4 top-[68px] rounded-2xl p-5 flex flex-col gap-3 md:hidden z-50 pointer-events-auto glass-drawer"
            style={{
              backgroundColor: isDark
                ? "rgba(5, 4, 9, 0.88)"
                : "rgba(255, 253, 246, 0.94)",
              backdropFilter: "blur(20px) saturate(1.5)",
              WebkitBackdropFilter: "blur(20px) saturate(1.5)",
              border: isDark
                ? "1px solid rgba(255, 255, 255, 0.16)"
                : "1px solid rgba(31, 70, 51, 0.14)",
              boxShadow: "0 16px 40px rgba(5, 4, 9, 0.16)",
            }}
          >
            <div
              className={`flex flex-col gap-1 pb-3 border-b ${
                isDark ? "border-white/10" : "border-[#1F4633]/10"
              }`}
            >
              {navigation.links.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-sm font-medium py-2.5 px-3 rounded-xl transition-colors ${
                      isDark
                        ? isActive
                          ? "text-[#F7F1DB] bg-white/12 font-semibold"
                          : "text-[#F7F1DB]/80 hover:text-white"
                        : isActive
                        ? "text-[#050409] bg-[#1F4633]/10 font-semibold"
                        : "text-[#050409]/80 hover:text-[#1F4633]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {isBookingExternal ? (
              <a
                href={navigation.ctaPrimary.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-center text-sm font-medium py-2.5 rounded-full transition-colors shadow-sm ${
                  isDark
                    ? "bg-[#F7F1DB] text-[#050409] hover:bg-white"
                    : "bg-[#050409] text-[#F7F1DB] hover:bg-[#1F4633]"
                }`}
              >
                {navigation.ctaPrimary.label}
              </a>
            ) : (
              <Link
                href={navigation.ctaPrimary.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-center text-sm font-medium py-2.5 rounded-full transition-colors shadow-sm ${
                  isDark
                    ? "bg-[#F7F1DB] text-[#050409] hover:bg-white"
                    : "bg-[#050409] text-[#F7F1DB] hover:bg-[#1F4633]"
                }`}
              >
                {navigation.ctaPrimary.label}
              </Link>
            )}
          </div>
        )}

        {/* Fallback for browsers without backdrop-filter */}
        <style jsx global>{`
          @supports not ((backdrop-filter: blur(18px)) or (-webkit-backdrop-filter: blur(18px))) {
            .glass-nav-pill {
              background-color: rgba(255, 253, 246, 0.94) !important;
            }
            .glass-drawer {
              background-color: rgba(255, 253, 246, 0.98) !important;
            }
          }
        `}</style>
      </header>
    </>
  );
}
