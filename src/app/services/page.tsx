import React from "react";
import { Navbar } from "@/components/Navbar";
import { Services } from "@/components/Services";
import { HowIWork } from "@/components/HowIWork";
import { Footer } from "@/components/Footer";
import { siteContent } from "@/data/content";

export const metadata = {
  title: `Services & Process | ${siteContent.brand.name}`,
  description: siteContent.services.description,
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F1DB] text-[#050409]">
      <Navbar />
      <main className="flex-1 pt-0 md:pt-4">
        <Services />
        <HowIWork />
      </main>
      <Footer />
    </div>
  );
}
