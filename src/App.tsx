import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { I18nProvider } from "@/i18n";
import { ExperienceProvider } from "@/hooks/useExperience";
import { SkipLink } from "@/components/layout/SkipLink";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { GovernorBanner } from "@/components/layout/GovernorBanner";
import { StudioCursor } from "@/components/cursor/StudioCursor";
import { Toaster } from "@/components/ui/sonner";
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";

const ProjectDetail = lazy(() => import("@/components/project/ProjectDetail"));

export default function App() {
  return (
    <I18nProvider>
      <ExperienceProvider>
        <BrowserRouter>
          <div className="relative min-h-[100svh] w-full max-w-full overflow-x-clip flex flex-col bg-[var(--bg)] text-[var(--ink)] transition-colors duration-300">
            <SkipLink />
            <Nav />
            <StudioCursor />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route
                path="/karya/:slug"
                element={
                  <Suspense
                    fallback={
                      <main
                        id="main-content"
                        className="relative z-10 flex-1 min-h-[80svh] pt-28 px-5 sm:px-8 lg:px-12"
                      >
                        <p className="type-body text-[var(--ink-muted)]">Memuat detail karya...</p>
                      </main>
                    }
                  >
                    <ProjectDetail />
                  </Suspense>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
            <GovernorBanner />
            <Toaster />
          </div>
        </BrowserRouter>
      </ExperienceProvider>
    </I18nProvider>
  );
}
