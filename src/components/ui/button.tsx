import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full text-sm font-bold transition-all duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        emerald:
          "bg-emerald-800 text-white border border-white/20 shadow-md hover:bg-forest-950 hover:-translate-y-0.5",
        heroEmerald:
          "bg-emerald-btn text-white border border-emerald-300/30 shadow-lg hover:brightness-110 hover:-translate-y-0.5",
        gold:
          "bg-gold-500 text-forest-950 border border-white/35 shadow-md hover:brightness-105 hover:-translate-y-0.5",
        glass:
          "bg-[#1E352F]/80 text-white font-semibold border border-white/25 backdrop-blur-sm hover:bg-[#1E352F] hover:-translate-y-0.5",
        outline:
          "bg-surface text-forest-950 border border-line shadow-xs hover:border-emerald-600/40 hover:bg-canvas",
        ghost:
          "text-ink-muted hover:text-forest-950 hover:bg-canvas",
      },
      size: {
        default: "px-6 py-3",
        sm: "px-4 py-2 text-xs",
        lg: "px-7 py-3.5 text-sm",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "emerald",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

