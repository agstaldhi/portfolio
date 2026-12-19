import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import { milestones } from "@/data/timeline";
import { profile } from "@/data/profile";
import { useT } from "@/i18n/context";
import { useExperience } from "@/hooks/experienceContext";
import { RevealWeave } from "@/components/layout/RevealWeave";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function Jejak() {
  const { t, pick } = useT();
  const { motionActive } = useExperience();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (!motionActive) {
      setProgress(1);
      return;
    }

    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const raw = (vh * 0.72 - rect.top) / Math.max(rect.height, 1);
      setProgress(Math.min(Math.max(raw, 0.08), 1));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [motionActive]);

  return (
    <section
      id="jejak"
      ref={sectionRef}
      aria-labelledby="jejak-heading"
      className="relative z-10 py-[var(--section-py)] border-t border-[var(--line)] bg-[var(--bg)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-4 min-w-0 space-y-6">
            <RevealWeave showRule>
              <h2 id="jejak-heading" className="type-display-l text-[var(--ink)]">
                {t.jejak.heading}
              </h2>
              <p className="mt-3 type-body text-[var(--ink-muted)]">
                {t.jejak.intro}
              </p>
            </RevealWeave>

            <div className="pt-2 space-y-3">
              {/* TODO(Aldhi): add public/cv-aldhi.pdf and set profile.cvUrl */}
              {profile.cvUrl ? (
                <Button asChild size="lg">
                  <a href={profile.cvUrl} download>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{t.jejak.cvButtonReady}</span>
                  </a>
                </Button>
              ) : (
                <>
                  <Button size="lg" variant="outline" disabled aria-disabled="true">
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{t.jejak.cvButtonComingSoon}</span>
                  </Button>
                  <p className="type-small text-[var(--ink-muted)]">{t.jejak.cvNote}</p>
                </>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6 min-w-0 space-y-8">
            <div className="rounded-[4px] border border-[var(--line)] bg-[var(--bg-elevated)] px-5 py-4">
              <p className="type-small text-[var(--ink-muted)]">
                {t.jejak.placeholderNotice}
              </p>
            </div>

            <div className="relative pl-8">
              {/* Scroll-drawn vertical progress line */}
              <div
                aria-hidden="true"
                className="absolute left-2 top-2 bottom-2 w-px bg-[var(--line)]"
              />
              <div
                aria-hidden="true"
                className="absolute left-2 top-2 bottom-2 w-[2px] origin-top bg-[var(--accent)]"
                style={{ transform: `scaleY(${progress.toFixed(3)})` }}
              />

              <ol className="space-y-8">
                {milestones.map((item, idx) => {
                  const threshold = (idx + 0.3) / Math.max(milestones.length, 1);
                  const reached = progress >= threshold;
                  return (
                    <li
                      key={item.id}
                      className="relative border-b border-[var(--line)] pb-7 last:border-b-0 last:pb-0"
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute -left-[1.82rem] top-2 h-2.5 w-2.5 rounded-full border transition-colors duration-300",
                          reached
                            ? "bg-[var(--accent)] border-[var(--accent)]"
                            : "bg-[var(--bg)] border-[var(--line-strong)]"
                        )}
                      />

                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="type-small font-semibold text-[var(--accent)]">
                          {item.date}
                        </span>
                        <span className="type-small text-[var(--ink-muted)]">
                          {t.jejak.kindLabels[item.kind]}
                        </span>
                      </div>

                      <h3 className="mt-1 type-heading text-[var(--ink)]">
                        {pick(item.title)}
                      </h3>

                      {item.org && (
                        <p className="mt-1 type-small font-medium text-[var(--ink-muted)]">
                          {item.org}
                        </p>
                      )}

                      <p className="mt-2 type-body text-[var(--ink-muted)]">
                        {pick(item.detail)}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
