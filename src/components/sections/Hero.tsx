import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowDown, Github } from "lucide-react";
import { profile } from "@/data/profile";
import { useT } from "@/i18n/context";
import { useExperience } from "@/hooks/experienceContext";
import { Button } from "@/components/ui/button";

const HeroGateCanvas = lazy(() => import("@/components/gl/HeroGateCanvas"));

export function Hero() {
  const { t, lang, pick } = useT();
  const { tier, motionActive, scrollToSection } = useExperience();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [exitProgress, setExitProgress] = useState(0);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.01 }
    );
    io.observe(el);

    const onScroll = () => {
      const h = Math.max(el.offsetHeight, window.innerHeight, 1);
      const p = Math.min(Math.max(window.scrollY / h, 0), 1);
      setExitProgress(p);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      data-theme="dark"
      aria-labelledby="hero-heading"
      className="relative z-10 min-h-[100svh] w-full max-w-full overflow-hidden flex flex-col justify-end bg-[#050608] text-[#F3F0EA]"
    >
      {/* Full-bleed 3D Monolith & Molten Amber-Gold Gate (opening section only) */}
      {tier !== 0 && (
        <Suspense fallback={null}>
          <HeroGateCanvas
            tier={tier}
            exitProgress={exitProgress}
            paused={!motionActive}
            visible={inView}
          />
        </Suspense>
      )}

      {/* Atmospheric vignette + bottom scrim keeping typography crisp on desktop & mobile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] cinema-vignette"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] cinema-grain"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[56svh] z-[3] bg-gradient-to-t from-[#050608] via-[#050608]/70 to-transparent"
      />

      {/* Bottom editorial overlay leaving center/upper 3D monolith gate open */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-64 sm:pt-28 pb-8 sm:pb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl min-w-0 space-y-3">
            <p className="type-small font-semibold text-[var(--accent)]">
              {pick(profile.role)}
            </p>
            <h1 id="hero-heading" className="type-display-xl text-[var(--ink)]">
              {profile.name}
            </h1>
            <p className="type-body text-[var(--ink-muted)] max-w-[52ch]">
              {pick(profile.heroLine)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-[4px] border border-[var(--line-strong)] bg-[#080A0F]/85 text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <Button size="lg" onClick={() => scrollToSection("karya")}>
              {t.hero.ctaPrimary}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("kontak")}
              className="bg-[#080A0F]/80"
            >
              {t.hero.ctaSecondary}
            </Button>
          </div>
        </div>

        {/* Clean scroll cue transitioning into normal portfolio sections */}
        <div className="mt-8 pt-4 border-t border-[var(--line)] flex items-center justify-between text-xs text-[var(--ink-muted)]">
          <button
            type="button"
            onClick={() => scrollToSection("profil")}
            className="min-h-[44px] inline-flex items-center gap-2 hover:text-[var(--ink)] transition-colors"
          >
            <ArrowDown className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>
              {lang === "id"
                ? "Gulir untuk menjelajahi profil dan karya"
                : "Scroll to explore profile and work"}
            </span>
          </button>
          <span className="hidden sm:inline">{pick(profile.responsePromise)}</span>
        </div>
      </div>
    </section>
  );
}
