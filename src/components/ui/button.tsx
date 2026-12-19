import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[2px] text-sm font-semibold transition-all duration-200 min-h-[44px] px-5 py-2.5 border disabled:opacity-45 disabled:cursor-not-allowed active:translate-y-px",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)] hover:opacity-90",
        outline:
          "bg-transparent text-[var(--ink)] border-[var(--line-strong)] hover:border-[var(--ink)] hover:bg-[var(--bg-elevated)]",
        ghost:
          "bg-transparent text-[var(--ink)] border-transparent hover:bg-[var(--bg-elevated)]",
        link: "bg-transparent border-transparent px-0 min-h-[44px] text-[var(--accent)] underline underline-offset-4 hover:opacity-80",
      },
      size: {
        default: "min-h-[44px] px-5 py-2.5 text-sm",
        lg: "min-h-[48px] px-7 py-3 text-sm sm:text-base",
        icon: "min-h-[44px] min-w-[44px] p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, type = "button", ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...(!asChild ? { type } : {})}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
