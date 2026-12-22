import React from "react";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { siteContent } from "@/data/content";

export const metadata = {
  title: `Contact | ${siteContent.brand.name}`,
  description: "Book a free discovery call or send a direct inquiry.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#1F4633] text-[#F7F1DB]">
      <Navbar />
      <main className="flex-1">
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
