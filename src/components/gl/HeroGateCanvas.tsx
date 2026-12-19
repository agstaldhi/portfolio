import { useEffect, useRef } from "react";
import { HeroGateWorld } from "@/gl/heroGate/HeroGateWorld";
import type { Tier } from "@/gl/tiers";

interface HeroGateCanvasProps {
  tier: Exclude<Tier, 0>;
  exitProgress: number;
  paused: boolean;
  visible: boolean;
}

export default function HeroGateCanvas({
  tier,
  exitProgress,
  paused,
  visible,
}: HeroGateCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const worldRef = useRef<HeroGateWorld | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const world = new HeroGateWorld(canvas, tier, paused);
    worldRef.current = world;
    return () => {
      world.dispose();
      worldRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tier]);

  useEffect(() => {
    worldRef.current?.setExitProgress(exitProgress);
  }, [exitProgress]);

  useEffect(() => {
    worldRef.current?.setPaused(paused);
  }, [paused]);

  useEffect(() => {
    worldRef.current?.setVisible(visible);
  }, [visible]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full max-w-full block"
    />
  );
}
