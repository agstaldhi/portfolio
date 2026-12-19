import { createContext, useContext } from "react";
import type { SectionId, ThemeMode } from "@/gl/scrollBridge";
import type { Tier } from "@/gl/tiers";

export interface ExperienceContextValue {
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  motionActive: boolean;
  setMotionActive: (value: boolean) => void;
  osReducedMotion: boolean;
  showMotionUnlockBanner: boolean;
  dismissMotionBanner: () => void;
  tier: Tier;
  activeSection: SectionId;
  governorNotice: boolean;
  dismissGovernorNotice: () => void;
  reportTierChange: (nextTier: Tier, fromGovernor: boolean) => void;
  scrollToSection: (id: SectionId) => void;
  scrollToPosition: (top: number, immediate?: boolean) => void;
  scrollToTop: () => void;
}

export const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error("useExperience: must be used inside ExperienceProvider");
  }
  return ctx;
}
