import { Play, X } from "lucide-react";
import { useExperience } from "@/hooks/experienceContext";
import { useT } from "@/i18n/context";

export function GovernorBanner() {
  const {
    governorNotice,
    dismissGovernorNotice,
    showMotionUnlockBanner,
    dismissMotionBanner,
    setMotionActive,
  } = useExperience();
  const { t } = useT();

  if (governorNotice) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-5 left-5 right-5 sm:left-auto sm:right-6 sm:max-w-md z-50 flex items-center gap-3 border border-[var(--line-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] px-4 py-3 rounded-[4px]"
      >
        <p className="type-small flex-1">{t.system.governorNotice}</p>
        <button
          type="button"
          onClick={dismissGovernorNotice}
          aria-label={t.system.dismiss}
          className="min-h-[44px] min-w-[44px] -mr-2 inline-flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    );
  }

  if (showMotionUnlockBanner) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed bottom-5 left-5 right-5 sm:left-6 sm:right-auto sm:max-w-lg z-50 flex flex-wrap sm:flex-nowrap items-center gap-3 border border-[var(--line-strong)] bg-[var(--bg-elevated)] text-[var(--ink)] px-4 py-3 rounded-[4px]"
      >
        <p className="type-small flex-1 text-[var(--ink-muted)]">{t.system.motionUnlockNotice}</p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMotionActive(true)}
            className="min-h-[44px] inline-flex items-center gap-1.5 bg-[var(--accent)] text-[var(--accent-ink)] px-3.5 rounded-[2px] text-xs font-bold hover:opacity-90 transition-opacity"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.system.motionUnlockCta}</span>
          </button>
          <button
            type="button"
            onClick={dismissMotionBanner}
            aria-label={t.system.dismiss}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  return null;
}
