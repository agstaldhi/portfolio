import { useEffect, useRef, useState } from "react";
import { useExperience } from "@/hooks/experienceContext";
import { cn } from "@/lib/cn";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  showRule?: boolean;
}

export function RevealWeave({ children, className, showRule = false }: RevealProps) {
  const { motionActive } = useExperience();
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(!motionActive);

  useEffect(() => {
    if (!motionActive) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );

    io.observe(node);
    return () => io.disconnect();
  }, [motionActive]);

  return (
    <div ref={ref} className={cn("space-y-4", className)}>
      <div className="studio-reveal" data-visible={visible ? "true" : "false"}>
        {children}
      </div>
      {showRule && (
        <div
          aria-hidden="true"
          className="studio-rule"
          data-visible={visible ? "true" : "false"}
        />
      )}
    </div>
  );
}
