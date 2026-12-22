import React from "react";
import { Navbar } from "@/components/Navbar";
import { InteractiveDemo } from "@/components/InteractiveDemo";
import { Footer } from "@/components/Footer";
import { siteContent } from "@/data/content";

export const metadata = {
  title: `Interactive Demo | ${siteContent.brand.name}`,
  description:
    "Watch a lead become a booked meeting step by step, or run a simulated Clay waterfall enrichment table.",
};

export default function DemoPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050409] text-[#F7F1DB]">
      <Navbar />
      <main className="flex-1">
        <InteractiveDemo />
      </main>
      <Footer />
    </div>
  );
}
