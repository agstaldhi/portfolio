import { useEffect, useRef, useState } from "react";
import { useExperience } from "@/hooks/experienceContext";

/**
 * Refined desktop-only magnetic focus cursor ring. Native cursor stays visible.
 */
export function StudioCursor() {
  const { motionActive } = useExperience();
  const [enabled, setEnabled] = useState(false);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!motionActive) {
      setEnabled(false);
      return;
    }
    setEnabled(window.matchMedia("(pointer: fine)").matches);
  }, [motionActive]);

  useEffect(() => {
    if (!enabled) return;

    let rx = -100;
    let ry = -100;
    let tx = -100;
    let ty = -100;
    let hovered = false;
    let visible = false;
    let rafId: number | null = null;

    const tick = () => {
      rafId = null;
      if (!visible || !ringRef.current) return;
      rx += (tx - rx) * 0.22;
      ry += (ty - ry) * 0.22;
      const scale = hovered ? 1.55 : 1;
      ringRef.current.style.transform = `translate3d(${(rx - 14).toFixed(1)}px, ${(ry - 14).toFixed(1)}px, 0) scale(${scale})`;
      ringRef.current.style.opacity = hovered ? "0.9" : "0.45";

      if (Math.hypot(tx - rx, ty - ry) > 0.3) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        rx = tx;
        ry = ty;
      }
      const el = e.target as HTMLElement | null;
      hovered = Boolean(el?.closest("a, button, input, textarea, [role='button']"));
      if (rafId === null) rafId = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      visible = false;
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-50 h-7 w-7 rounded-full border border-[var(--accent)] pointer-events-none opacity-0 transition-[border-color] duration-200"
      style={{ willChange: "transform" }}
    />
  );
}
