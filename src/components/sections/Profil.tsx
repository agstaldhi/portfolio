import { useEffect, useRef } from "react";
import portraitImg from "@/assets/hero-ocean.png";
import { profile } from "@/data/profile";
import { useT } from "@/i18n/context";
import { useExperience } from "@/hooks/experienceContext";
import { RevealWeave } from "@/components/layout/RevealWeave";

export function Profil() {
  const { t, pick } = useT();
  const { motionActive } = useExperience();
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!motionActive) {
      if (portraitRef.current) portraitRef.current.style.transform = "";
      return;
    }

    const onScroll = () => {
      const sec = sectionRef.current;
      const fig = portraitRef.current;
      if (!sec || !fig) return;
      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = (vh - rect.top) / (vh + rect.height) - 0.5;
      const shift = Math.max(-22, Math.min(22, progress * -40));
      fig.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [motionActive]);

  return (
    <section
      id="profil"
      ref={sectionRef}
      aria-labelledby="profil-heading"
      className="relative z-10 py-[var(--section-py)] border-t border-[var(--line)] bg-[var(--bg)]/82 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Portrait column */}
          <div className="lg:col-span-5 min-w-0">
            <figure
              ref={portraitRef}
              className="overflow-hidden rounded-[6px] border border-[var(--line)] bg-[var(--bg-elevated)] max-w-md"
            >
              <img
                src={portraitImg}
                alt={t.hero.portraitAlt}
                width={1500}
                height={2001}
                loading="lazy"
                className="w-full aspect-[4/5] object-cover object-top"
              />
            </figure>
          </div>

          {/* Editorial narrative + focus areas */}
          <div className="lg:col-span-6 lg:col-start-7 min-w-0 space-y-10">
            <RevealWeave showRule>
              <h2 id="profil-heading" className="type-display-l text-[var(--ink)]">
                {t.profil.heading}
              </h2>
              <p className="mt-3 type-small text-[var(--ink-muted)]">
                {t.profil.lead}
              </p>
            </RevealWeave>

            <RevealWeave className="space-y-5">
              {profile.bio.map((paragraph, idx) => (
                <p key={idx} className="type-body text-[var(--ink)]">
                  {pick(paragraph)}
                </p>
              ))}
            </RevealWeave>

            <div className="pt-6 border-t border-[var(--line)]">
              <h3 className="type-small font-semibold text-[var(--accent)] mb-6">
                {t.profil.focusHeading}
              </h3>

              <div className="divide-y divide-[var(--line)]">
                {profile.focusAreas.map((area) => (
                  <div
                    key={area.id}
                    className="py-5 first:pt-0 last:pb-0 grid gap-2 sm:grid-cols-12 items-baseline"
                  >
                    <h4 className="sm:col-span-5 font-display text-base font-semibold text-[var(--ink)]">
                      {pick(area.title)}
                    </h4>
                    <p className="sm:col-span-7 type-small text-[var(--ink-muted)]">
                      {pick(area.detail)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
