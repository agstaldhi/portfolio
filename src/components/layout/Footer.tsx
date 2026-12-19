import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { useT } from "@/i18n/context";
import { useExperience } from "@/hooks/experienceContext";

export function Footer() {
  const { t } = useT();
  const { scrollToTop } = useExperience();
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[var(--line)] bg-[var(--bg)] py-12 transition-colors duration-300">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-1">
          <p className="font-display text-base font-semibold text-[var(--ink)]">
            {year} {t.footer.copyright}
          </p>
          <p className="type-small text-[var(--ink-muted)]">{t.footer.builtNote}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href={`mailto:${profile.email}`}
            className="min-h-[44px] inline-flex items-center text-sm text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
          >
            {profile.email}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center text-sm text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center text-sm text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={profile.x}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center text-sm text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
          >
            X ({profile.xHandle})
          </a>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="min-h-[44px] self-start md:self-auto inline-flex items-center gap-2 border border-[var(--line-strong)] rounded-[2px] px-4 py-2 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
          <span>{t.footer.backToTop}</span>
        </button>
      </div>
    </footer>
  );
}
