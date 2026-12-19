import type { Tier } from "./tiers";

export type ThemeMode = "dark" | "light";

export const SECTION_IDS = [
  "top",
  "profil",
  "karya",
  "keahlian",
  "jejak",
  "kontak",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

interface SectionMetric {
  id: SectionId;
  top: number;
  height: number;
}

type BridgeListener = () => void;

export const bridge = {
  y: 0,
  vy: 0,
  progress: 0,
  section: 0,
  sectionId: "top" as SectionId,
  sectionProgress: 0,
  pointer: { x: 0.5, y: 0.5, vx: 0, vy: 0, down: false, active: false },
  theme: "dark" as ThemeMode,
  tier: 0 as Tier,
  paused: false,
  lastActivityAt: typeof performance !== "undefined" ? performance.now() : 0,
};

let sectionMetrics: SectionMetric[] = [];
const sectionListeners = new Set<BridgeListener>();

export function subscribeSectionChange(listener: BridgeListener): () => void {
  sectionListeners.add(listener);
  return () => {
    sectionListeners.delete(listener);
  };
}

function notifySectionListeners(): void {
  sectionListeners.forEach((fn) => fn());
}

export function markActivity(): void {
  bridge.lastActivityAt = typeof performance !== "undefined" ? performance.now() : Date.now();
}

export function measureSections(): void {
  if (typeof document === "undefined") return;
  const scrollY = window.scrollY || 0;
  const next: SectionMetric[] = [];

  for (const id of SECTION_IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    next.push({
      id,
      top: rect.top + scrollY,
      height: Math.max(rect.height, 1),
    });
  }

  sectionMetrics = next;
  updateScrollState(scrollY, 0);
}

export function updateScrollState(scrollY: number, velocity: number): void {
  if (typeof window === "undefined") return;
  const maxScroll = Math.max(
    document.documentElement.scrollHeight - window.innerHeight,
    1
  );

  bridge.y = scrollY;
  bridge.vy = velocity;
  bridge.progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

  if (Math.abs(velocity) > 0.2) {
    markActivity();
  }

  if (sectionMetrics.length === 0) return;

  const probeY = scrollY + window.innerHeight * 0.4;
  let activeIndex = 0;

  for (let i = 0; i < sectionMetrics.length; i++) {
    if (probeY >= sectionMetrics[i].top) {
      activeIndex = i;
    } else {
      break;
    }
  }

  const currentMetric = sectionMetrics[activeIndex];
  const localProgress = Math.min(
    Math.max((probeY - currentMetric.top) / currentMetric.height, 0),
    1
  );

  const prevSection = bridge.section;
  bridge.section = activeIndex;
  bridge.sectionId = currentMetric.id;
  bridge.sectionProgress = localProgress;

  if (prevSection !== activeIndex) {
    notifySectionListeners();
  }
}
