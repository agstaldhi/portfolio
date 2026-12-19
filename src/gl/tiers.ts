export type Tier = 0 | 1 | 2 | 3;

export interface TierSpec {
  dpr: number;
  segments: readonly [number, number];
  density: number;
  strands: number;
  fpsCap: number;
}

export const TIER_CONFIG: Record<Exclude<Tier, 0>, TierSpec> = {
  1: { dpr: 1.0, segments: [64, 64], density: 64, strands: 36, fpsCap: 30 },
  2: { dpr: 1.35, segments: [110, 128], density: 84, strands: 110, fpsCap: 60 },
  3: { dpr: 1.75, segments: [160, 200], density: 108, strands: 220, fpsCap: 60 },
};

const TIER_SESSION_KEY = "aldhi:tier";
export const LITE_STORAGE_KEY = "aldhi:lite";
export const MOTION_STORAGE_KEY = "aldhi:motion";

interface NavigatorWithDeviceInfo extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
  };
}

export function isWebGLAvailable(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const ctx =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(ctx);
  } catch {
    return false;
  }
}

/**
 * Hardware-only graphics tier detection.
 * Deliberately decoupled from prefers-reduced-motion so 3D can still render
 * statically (or full 60fps when the user unlocks motion on Windows/OS).
 */
export function detectHardwareTier(liteOverride?: boolean): Tier {
  if (typeof window === "undefined") return 0;

  const nav = navigator as NavigatorWithDeviceInfo;
  if (nav.connection?.saveData) return 0;

  if (liteOverride === true) return 0;
  try {
    if (liteOverride === undefined && window.localStorage.getItem(LITE_STORAGE_KEY) === "1") {
      return 0;
    }
  } catch {
    // Ignore storage access failures
  }

  if (!isWebGLAvailable()) return 0;

  let persistedTier: Tier | null = null;
  try {
    const raw = window.sessionStorage.getItem(TIER_SESSION_KEY);
    if (raw === "0" || raw === "1" || raw === "2" || raw === "3") {
      persistedTier = Number(raw) as Tier;
    }
  } catch {
    // Ignore sessionStorage restrictions
  }

  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const cores = navigator.hardwareConcurrency ?? 4;
  const mem = nav.deviceMemory ?? 4;

  let hardwareTier: Tier;
  if (mem <= 2 || cores <= 2) {
    hardwareTier = 1;
  } else if (coarse || cores < 8) {
    hardwareTier = 2;
  } else {
    hardwareTier = 3;
  }

  if (persistedTier !== null && persistedTier > 0) {
    return Math.min(hardwareTier, persistedTier) as Tier;
  }
  return hardwareTier;
}

export function persistTier(tier: Tier): void {
  try {
    window.sessionStorage.setItem(TIER_SESSION_KEY, String(tier));
  } catch {
    // Ignore storage restrictions
  }
}

export function getDprForTier(tier: Exclude<Tier, 0>): number {
  const deviceDpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
  const coarse = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
  const cap = tier === 2 && !coarse ? 1.5 : TIER_CONFIG[tier].dpr;
  return Math.min(deviceDpr, cap);
}

export class FrameGovernor {
  private warmupElapsed = 0;
  private emaMs = 16.67;
  private slowStreak = 0;

  reset(): void {
    this.warmupElapsed = 0;
    this.emaMs = 16.67;
    this.slowStreak = 0;
  }

  sample(deltaMs: number, fpsCap: number): boolean {
    if (deltaMs <= 0 || deltaMs > 250) return false;

    if (this.warmupElapsed < 2500) {
      this.warmupElapsed += deltaMs;
      return false;
    }

    const budgetMs = 1000 / fpsCap;
    this.emaMs = this.emaMs * 0.92 + deltaMs * 0.08;

    if (this.emaMs > budgetMs * 1.45) {
      this.slowStreak += 1;
      if (this.slowStreak >= 100) {
        this.slowStreak = 0;
        this.emaMs = budgetMs;
        return true;
      }
    } else {
      this.slowStreak = Math.max(0, this.slowStreak - 2);
    }

    return false;
  }
}
