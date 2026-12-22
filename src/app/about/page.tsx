import React from "react";
import { Navbar } from "@/components/Navbar";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";
import { siteContent } from "@/data/content";

export const metadata = {
  title: `About ${siteContent.brand.creator} | ${siteContent.brand.name}`,
  description: siteContent.about.bio,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6E8] text-[#050409]">
      <Navbar />
      <main className="flex-1">
        <About />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
