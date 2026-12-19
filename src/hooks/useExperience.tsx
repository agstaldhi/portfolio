import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type Lenis from "lenis";
import {
  bridge,
  markActivity,
  measureSections,
  subscribeSectionChange,
  updateScrollState,
  type SectionId,
  type ThemeMode,
} from "@/gl/scrollBridge";
import { detectHardwareTier, MOTION_STORAGE_KEY, type Tier } from "@/gl/tiers";
import { useReducedMotion } from "./useReducedMotion";
import { ExperienceContext, type ExperienceContextValue } from "./experienceContext";

const THEME_STORAGE_KEY = "aldhi:theme";

function readInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Ignore storage restrictions
  }
  return "dark";
}

function readInitialMotion(osReduced: boolean): boolean {
  if (typeof window === "undefined") return !osReduced;
  try {
    const saved = window.localStorage.getItem(MOTION_STORAGE_KEY);
    if (saved === "on") return true;
    if (saved === "off") return false;
  } catch {
    // Ignore storage restrictions
  }
  return !osReduced;
}

export function ExperienceProvider({ children }: { children: React.ReactNode }) {
  const osReducedMotion = useReducedMotion();
  const [theme, setThemeState] = useState<ThemeMode>(readInitialTheme);
  const [motionActive, setMotionActiveState] = useState<boolean>(() =>
    readInitialMotion(osReducedMotion)
  );
  const [motionBannerDismissed, setMotionBannerDismissed] = useState<boolean>(false);
  const [tier, setTier] = useState<Tier>(() => detectHardwareTier(false));
  const [governorNotice, setGovernorNotice] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<SectionId>(bridge.sectionId);

  const lenisRef = useRef<Lenis | null>(null);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const setMotionActive = useCallback((next: boolean) => {
    setMotionActiveState(next);
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, next ? "on" : "off");
    } catch {
      // Ignore storage errors
    }
    if (next) {
      setMotionBannerDismissed(true);
    }
  }, []);

  const reportTierChange = useCallback((nextTier: Tier, fromGovernor: boolean) => {
    setTier(nextTier);
    bridge.tier = nextTier;
    if (nextTier === 0 && fromGovernor) {
      setGovernorNotice(true);
    }
  }, []);

  const dismissGovernorNotice = useCallback(() => setGovernorNotice(false), []);
  const dismissMotionBanner = useCallback(() => setMotionBannerDismissed(true), []);

  // Sync theme attribute & WebGL bridge
  useEffect(() => {
    bridge.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    document.body.setAttribute("data-theme", theme);
  }, [theme]);

  // Sync motion state & CSS override
  useEffect(() => {
    bridge.paused = !motionActive;
    bridge.tier = tier;
    document.documentElement.setAttribute("data-paused", motionActive ? "false" : "true");
    document.documentElement.setAttribute("data-motion-override", motionActive ? "on" : "off");
  }, [motionActive, tier]);

  useEffect(() => {
    return subscribeSectionChange(() => {
      setActiveSection(bridge.sectionId);
    });
  }, []);

  // Global pointer tracking for 3D sculpture & cursor
  useEffect(() => {
    let lastX = 0.5;
    let lastY = 0.5;

    const onPointerMove = (e: PointerEvent) => {
      const w = Math.max(window.innerWidth, 1);
      const h = Math.max(window.innerHeight, 1);
      const nx = e.clientX / w;
      const ny = 1 - e.clientY / h;
      bridge.pointer.vx = nx - lastX;
      bridge.pointer.vy = ny - lastY;
      bridge.pointer.x = nx;
      bridge.pointer.y = ny;
      bridge.pointer.active = true;
      lastX = nx;
      lastY = ny;
      markActivity();
    };

    const onPointerDown = (e: PointerEvent) => {
      bridge.pointer.down = true;
      onPointerMove(e);
    };

    const onPointerUp = () => {
      bridge.pointer.down = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  // Scroll engine: dynamic Lenis on fine-pointer desktop when motionActive; native scroll otherwise
  useEffect(() => {
    measureSections();

    const onResize = () => measureSections();
    window.addEventListener("resize", onResize, { passive: true });

    const ro = new ResizeObserver(() => measureSections());
    ro.observe(document.body);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => measureSections());
    }

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const useSmooth = motionActive && !coarse;

    let cancelled = false;
    let rafId = 0;
    let prevY = window.scrollY;

    const onNativeScroll = () => {
      const y = window.scrollY;
      updateScrollState(y, y - prevY);
      prevY = y;
    };

    if (useSmooth) {
      import("lenis")
        .then(({ default: LenisCtor }) => {
          if (cancelled) return;
          const lenis = new LenisCtor({
            duration: 1.05,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            syncTouch: false,
          });
          lenisRef.current = lenis;

          lenis.on("scroll", ({ scroll, velocity }) => {
            updateScrollState(scroll, velocity);
          });

          const raf = (time: number) => {
            if (cancelled) return;
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
          };
          rafId = requestAnimationFrame(raf);
        })
        .catch(() => {
          window.addEventListener("scroll", onNativeScroll, { passive: true });
        });

      return () => {
        cancelled = true;
        if (rafId) cancelAnimationFrame(rafId);
        lenisRef.current?.destroy();
        lenisRef.current = null;
        window.removeEventListener("scroll", onNativeScroll);
        window.removeEventListener("resize", onResize);
        ro.disconnect();
      };
    }

    window.addEventListener("scroll", onNativeScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onNativeScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, [motionActive]);

  const scrollToSection = useCallback(
    (id: SectionId) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (lenisRef.current) {
        lenisRef.current.resize();
        lenisRef.current.scrollTo(el, { offset: -64, force: true });
      } else {
        el.scrollIntoView({
          behavior: motionActive ? "smooth" : "auto",
          block: "start",
        });
      }
    },
    [motionActive]
  );

  const scrollToPosition = useCallback(
    (top: number, immediate = false) => {
      if (lenisRef.current) {
        lenisRef.current.resize();
        lenisRef.current.scrollTo(top, {
          immediate: immediate || !motionActive,
          force: immediate,
        });
      }
      if (immediate || !lenisRef.current) {
        window.scrollTo({
          top,
          behavior: !immediate && motionActive ? "smooth" : "auto",
        });
      }
    },
    [motionActive]
  );

  const scrollToTop = useCallback(() => {
    scrollToPosition(0);
  }, [scrollToPosition]);

  const showMotionUnlockBanner = osReducedMotion && !motionActive && !motionBannerDismissed;

  const value = useMemo<ExperienceContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      motionActive,
      setMotionActive,
      osReducedMotion,
      showMotionUnlockBanner,
      dismissMotionBanner,
      tier,
      activeSection,
      governorNotice,
      dismissGovernorNotice,
      reportTierChange,
      scrollToSection,
      scrollToPosition,
      scrollToTop,
    }),
    [
      theme,
      setTheme,
      toggleTheme,
      motionActive,
      setMotionActive,
      osReducedMotion,
      showMotionUnlockBanner,
      dismissMotionBanner,
      tier,
      activeSection,
      governorNotice,
      dismissGovernorNotice,
      reportTierChange,
      scrollToSection,
      scrollToPosition,
      scrollToTop,
    ]
  );

  return (
    <ExperienceContext.Provider value={value}>
      {children}
    </ExperienceContext.Provider>
  );
}
