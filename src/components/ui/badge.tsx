import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.6875rem] font-bold transition-colors",
  {
    variants: {
      variant: {
        emerald: "bg-emerald-800 text-gold-400 border border-white/15",
        goldSoft: "bg-gold-100 text-forest-950",
        gold: "bg-gold-500 text-forest-950",
        outline: "bg-surface text-ink-muted border border-line",
        darkGlass: "bg-[#061A15]/60 text-white/90 border border-white/30 backdrop-blur-xs uppercase tracking-wider text-[0.5625rem]",
      },
    },
    defaultVariants: {
      variant: "goldSoft",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

