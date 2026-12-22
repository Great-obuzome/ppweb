import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WorkingWith } from "@/components/WorkingWith";
import { SelectedWork } from "@/components/SelectedWork";
import { Services } from "@/components/Services";
import { InteractiveDemo } from "@/components/InteractiveDemo";
import { HowIWork } from "@/components/HowIWork";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F1DB] text-[#050409]">
      {/* Floating pill navbar */}
      <Navbar />

      <main className="flex-1">
        {/* 1. Hero (crisp first paint + draggable ring) */}
        <Hero />

        {/* 2. Platform strip */}
        <WorkingWith />

        {/* 3. Selected Work (proof first) */}
        <SelectedWork />

        {/* 4. Services (the 4 bento cards) */}
        <Services />

        {/* 5. Interactive Demo (tabbed: Watch it run + Try waterfall) */}
        <InteractiveDemo />

        {/* 6. Process (the 4 steps) */}
        <HowIWork />

        {/* 7. About */}
        <About />

        {/* 8. Testimonials (auto-hidden until real reviews exist) */}
        <Testimonials />

        {/* 9. Unified CTA + Contact */}
        <ContactSection />
      </main>

      {/* 10. Footer */}
      <Footer />
    </div>
  );
}
