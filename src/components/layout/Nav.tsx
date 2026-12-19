import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, Moon, Pause, Play, Sun } from "lucide-react";
import { useT } from "@/i18n/context";
import { useExperience } from "@/hooks/experienceContext";
import { profile } from "@/data/profile";
import type { SectionId } from "@/gl/scrollBridge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/cn";

export function Nav() {
  const { t, lang, setLang } = useT();
  const {
    theme,
    toggleTheme,
    motionActive,
    setMotionActive,
    activeSection,
    scrollToSection,
  } = useExperience();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems: { id: SectionId; label: string }[] = [
    { id: "profil", label: t.nav.profil },
    { id: "karya", label: t.nav.karya },
    { id: "keahlian", label: t.nav.keahlian },
    { id: "jejak", label: t.nav.jejak },
    { id: "kontak", label: t.nav.kontak },
  ];

  const handleSectionClick = (e: React.MouseEvent, id: SectionId) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }
    scrollToSection(id);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-[var(--line)] bg-[var(--bg-glass)] backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 sm:gap-4 px-4 sm:px-8 lg:px-12 h-16">
        <Link
          to="/"
          aria-label={t.nav.homeAria}
          onClick={(e) => {
            if (location.pathname === "/") {
              e.preventDefault();
              scrollToSection("top");
            }
          }}
          className="min-h-[44px] shrink-0 inline-flex items-center font-display text-base sm:text-lg font-semibold tracking-tight text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
        >
          <span className="hidden sm:inline">Agusta&nbsp;</span>
          <span>{profile.shortName}</span>
        </Link>

        {/* Clean borderless primary navigation */}
        <nav aria-label={t.nav.sectionNavAria} className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = location.pathname === "/" && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleSectionClick(e, item.id)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "min-h-[44px] inline-flex items-center text-sm font-medium transition-colors relative",
                  isActive
                    ? "text-[var(--ink)] font-semibold"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 inset-x-0 h-[2px] bg-[var(--accent)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Minimalist utility controls */}
        <div className="flex items-center gap-0.5 sm:gap-2 shrink-0">
          {/* Language switcher */}
          <div role="group" aria-label={t.nav.langLabel} className="inline-flex items-center">
            <button
              type="button"
              onClick={() => setLang("id")}
              aria-pressed={lang === "id"}
              className={cn(
                "min-h-[44px] min-w-[44px] px-2 text-xs font-semibold transition-colors",
                lang === "id" ? "text-[var(--accent)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              )}
            >
              ID
            </button>
            <span aria-hidden="true" className="text-[var(--line-strong)] text-xs">/</span>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={cn(
                "min-h-[44px] min-w-[44px] px-2 text-xs font-semibold transition-colors",
                lang === "en" ? "text-[var(--accent)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              )}
            >
              EN
            </button>
          </div>

          {/* Theme toggle (Dark Obsidian / Light Gallery) */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.nav.themeToLight : t.nav.themeToDark}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {/* 3D Motion play/pause toggle */}
          <button
            type="button"
            aria-pressed={!motionActive}
            aria-label={motionActive ? t.nav.pause : t.nav.play}
            title={motionActive ? t.nav.pause : t.nav.play}
            onClick={() => setMotionActive(!motionActive)}
            className={cn(
              "hidden sm:inline-flex min-h-[44px] min-w-[44px] items-center justify-center transition-colors",
              motionActive
                ? "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                : "text-[var(--accent)]"
            )}
          >
            {motionActive ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {/* Mobile menu button with explicit text label */}
          <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
            <DialogTrigger asChild>
              <button
                type="button"
                className="lg:hidden min-h-[44px] inline-flex items-center gap-1.5 px-3 text-xs font-semibold text-[var(--ink)] border border-[var(--line-strong)] rounded-[2px] hover:border-[var(--accent)] transition-colors"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
                <span>{t.nav.menu}</span>
              </button>
            </DialogTrigger>
            <DialogContent closeLabel={t.nav.closeMenu}>
              <DialogTitle className="mt-2">{profile.name}</DialogTitle>
              <DialogDescription className="mt-1">{t.nav.sectionNavAria}</DialogDescription>

              <nav aria-label={t.nav.sectionNavAria} className="mt-8 flex flex-col border-t border-[var(--line)]">
                {navItems.map((item) => {
                  const isActive = location.pathname === "/" && activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`/#${item.id}`}
                      onClick={(e) => handleSectionClick(e, item.id)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "min-h-[56px] flex items-center justify-between border-b border-[var(--line)] font-display text-2xl transition-colors",
                        isActive ? "text-[var(--accent)]" : "text-[var(--ink)] hover:text-[var(--accent)]"
                      )}
                    >
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </nav>

              <div className="mt-8 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setMotionActive(!motionActive)}
                  className="min-h-[48px] flex items-center justify-between px-4 border border-[var(--line-strong)] rounded-[2px] text-sm font-semibold text-[var(--ink)]"
                >
                  <span>{motionActive ? t.nav.pause : t.nav.play}</span>
                  {motionActive ? (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
