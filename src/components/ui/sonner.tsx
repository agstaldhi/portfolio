import { Toaster as Sonner } from "sonner";

export function Toaster() {
  return (
    <Sonner
      position="bottom-right"
      toastOptions={{
        style: {
          borderRadius: "4px",
          background: "var(--bg-elevated)",
          color: "var(--ink)",
          border: "1px solid var(--accent)",
          fontFamily: '"Hanken Grotesk Variable", system-ui, sans-serif',
        },
      }}
    />
  );
}
