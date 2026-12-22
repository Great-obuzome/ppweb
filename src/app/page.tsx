import Link from "next/link";
import { ArrowUpRight, Layers, Briefcase, PlayCircle, User, FileText } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WorkingWith } from "@/components/WorkingWith";
import { Footer } from "@/components/Footer";

const destinations = [
  {
    href: "/work",
    eyebrow: "Work",
    title: "Selected Systems & Blueprints",
    description: "Explore enrichment pipelines, n8n workflows, outbound setups, and downloadable starter JSONs.",
    icon: Briefcase,
  },
  {
    href: "/services",
    eyebrow: "Services",
    title: "What I Build & How I Work",
    description: "Clay research, B2B lead lists, cold outbound infrastructure, and AI agent automation.",
    icon: Layers,
  },
  {
    href: "/demo",
    eyebrow: "Interactive Demo",
    title: "Watch a Pipeline Run",
    description: "Step through an automated outbound flow or test a simulated waterfall enrichment table.",
    icon: PlayCircle,
  },
  {
    href: "/about",
    eyebrow: "About & CV",
    title: "Background & Experience",
    description: "Data analytics roots, GTM engineering roles, core stack, and a printable resume.",
    icon: User,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F1DB] text-[#050409]">
      <Navbar />

      <main className="flex-1">
        {/* 1. Hero (crisp first paint + larger circular ring) */}
        <Hero />

        {/* 2. Platform strip */}
        <WorkingWith />

        {/* 3. Concise multi-page directory */}
        <section className="w-full py-20 px-6 bg-[#F7F1DB]">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#1F4633] block mb-2">
                  Explore
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#050409]">
                  Every section, on its own clean page.
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-[#1F4633] text-[#1F4633] hover:text-[#F7F1DB] border border-[#1F4633]/20 text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Resume / CV</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#050409] hover:bg-[#1F4633] text-[#F7F1DB] text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Start a project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {destinations.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex flex-col justify-between p-6 rounded-[20px] bg-white/80 hover:bg-white border border-[#1F4633]/12 hover:border-[#1F4633]/40 shadow-2xs hover:shadow-md transition-all duration-200 hover:-translate-y-1"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-10 h-10 rounded-xl bg-[#1F4633]/10 text-[#1F4633] group-hover:bg-[#1F4633] group-hover:text-[#F7F1DB] flex items-center justify-center transition-colors">
                          <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#050409]/50 group-hover:text-[#1F4633] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#1F4633] block mb-1.5">
                        {item.eyebrow}
                      </span>
                      <h3 className="text-base font-bold text-[#050409] leading-snug mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#050409]/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <span className="mt-5 pt-3 border-t border-[#1F4633]/10 text-xs font-bold text-[#1F4633]">
                      Open page →
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
