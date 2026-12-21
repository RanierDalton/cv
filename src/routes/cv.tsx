import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { Timeline } from "@/components/portfolio/Timeline";
import { Cases } from "@/components/portfolio/Cases";
import { Projects } from "@/components/portfolio/Projects";
import { Certifications } from "@/components/portfolio/Certifications";
import { About } from "@/components/portfolio/About";
import { Footer } from "@/components/portfolio/Footer";
import { BackToTop } from "@/components/portfolio/BackToTop";
import { Roadmap } from "@/components/portfolio/Roadmap";
import i18n from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/cv")({
  head: () => pageHead(),
  component: Index,
});

export function Index() {
  // Aqui, e não no __root: lá o idioma trocava antes de a página hidratar (erro #418 do React).
  useEffect(() => {
    // Determine language preference on mount
    const saved = localStorage.getItem("i18nextLng");
    if (saved === "en" || saved === "pt") {
      i18n.changeLanguage(saved);
      document.documentElement.lang = saved === "en" ? "en" : "pt-BR";
    } else {
      const browserLang = navigator.language || "";
      if (browserLang.startsWith("en")) {
        i18n.changeLanguage("en");
        document.documentElement.lang = "en";
      } else {
        document.documentElement.lang = "pt-BR";
      }
    }

    // Set listener to keep html lang attribute in sync with manual toggles
    const handleLangChange = (lng: string) => {
      document.documentElement.lang = lng.startsWith("en") ? "en" : "pt-BR";
      localStorage.setItem("i18nextLng", lng);
    };
    i18n.on("languageChanged", handleLangChange);
    return () => {
      i18n.off("languageChanged", handleLangChange);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main id="page" className="relative">
        <Roadmap containerId="page" />
        <Hero />
        <Timeline />
        <Cases />
        <Projects />
        <Certifications />
        <About />
        <Footer />
      </main>
      <BackToTop />
    </div>
  );
}
