import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";
import { siteContent } from "@/data/content";

export const metadata = {
  title: `About ${siteContent.brand.creator}`,
  description:
    "GTM Engineer working remotely. I help logistics, freight and B2B teams build a steady sales pipeline.",
};

export default function AboutPage() {
  const workHref = siteContent.navigation.ctaPrimary.href;
  const isWorkExternal =
    workHref.startsWith("http://") || workHref.startsWith("https://");

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F1DB] text-[#050409]">
      <Navbar />
      <main className="flex-1">
        <About />
        <Testimonials />

        {/* Closing dark band */}
        <section
          data-nav-theme="dark"
          className="w-full bg-[#050409] text-[#F7F1DB] px-6 py-20 sm:py-24"
        >
          <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-8">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.1] text-[#F7F1DB]">
              Pipeline running thin? Let&apos;s fix that.
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-4">
              {isWorkExternal ? (
                <a
                  href={workHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[46px] px-7 py-3 rounded-full bg-[#F7F1DB] hover:bg-white text-[#050409] text-sm font-medium tracking-wide transition-colors active:scale-95"
                >
                  <span>Work with me</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={workHref}
                  className="inline-flex items-center gap-2 min-h-[46px] px-7 py-3 rounded-full bg-[#F7F1DB] hover:bg-white text-[#050409] text-sm font-medium tracking-wide transition-colors active:scale-95"
                >
                  <span>Work with me</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}

              <Link
                href="/contact"
                className="inline-flex items-center justify-center min-h-[46px] px-7 py-3 rounded-full border border-[#F7F1DB]/30 hover:border-[#F7F1DB] text-[#F7F1DB] hover:bg-white/10 text-sm font-medium tracking-wide transition-colors active:scale-95"
              >
                Send a message
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
