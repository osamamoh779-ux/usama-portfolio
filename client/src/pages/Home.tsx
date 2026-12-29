/**
 * Home Page - Usama Mohamed Portfolio
 * Gulf Elegance Design: Dark luxury with teal/gold accents
 * Focused on Saudi & GCC markets
 */
import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsStrip from "@/components/StatsStrip";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsGallery from "@/components/ProjectsGallery";
import EducationSection from "@/components/EducationSection";
import ServicesSection from "@/components/ServicesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { t } from "@/i18n";

export default function Home() {
  const [showBackground, setShowBackground] = useState(false);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <StatsStrip />
      <div id="projects">
        <ProjectsGallery />
      </div>
      <div id="services">
        <ServicesSection />
      </div>
      <div id="about">
        <AboutSection />
      </div>
      <div className="text-center pb-16">
        <button
          type="button"
          aria-expanded={showBackground}
          onClick={() => setShowBackground(!showBackground)}
          className="px-6 py-3 rounded-xl font-semibold border border-[oklch(0.72_0.16_200)]/50 text-[oklch(0.72_0.16_200)] hover:bg-white/5 transition-colors"
        >
          {showBackground
            ? t("Hide skills, experience & education")
            : t("Show skills, experience & education")}
        </button>
      </div>
      {showBackground && (
        <>
          <SkillsSection />
          <ExperienceSection />
          <EducationSection />
        </>
      )}
      <div id="contact">
        <ContactSection />
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
