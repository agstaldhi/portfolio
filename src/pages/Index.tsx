import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Hero } from "@/components/sections/Hero";
import { Profil } from "@/components/sections/Profil";
import { Karya } from "@/components/sections/Karya";
import { Keahlian } from "@/components/sections/Keahlian";
import { Jejak } from "@/components/sections/Jejak";
import { Kontak } from "@/components/sections/Kontak";
import { measureSections, SECTION_IDS, type SectionId } from "@/gl/scrollBridge";
import { useExperience } from "@/hooks/experienceContext";

export default function Index() {
  const location = useLocation();
  const { scrollToSection } = useExperience();

  useEffect(() => {
    measureSections();
    if (location.hash) {
      const target = location.hash.slice(1) as SectionId;
      if ((SECTION_IDS as readonly string[]).includes(target)) {
        const timer = window.setTimeout(() => scrollToSection(target), 60);
        return () => window.clearTimeout(timer);
      }
    }
  }, [location.hash, scrollToSection]);

  return (
    <main id="main-content" className="relative z-10 flex-1">
      <Hero />
      <Profil />
      <Karya />
      <Keahlian />
      <Jejak />
      <Kontak />
    </main>
  );
}
