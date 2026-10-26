import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-lg border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
        // SRS 6 Levels Badges
        srs0: "border-transparent bg-slate-500 text-white",
        srs1: "border-transparent bg-orange-500 text-white",
        srs2: "border-transparent bg-amber-500 text-white",
        srs3: "border-transparent bg-sky-500 text-white",
        srs4: "border-transparent bg-violet-500 text-white",
        srs5: "border-transparent bg-emerald-500 text-white",
        // Gamification Badges
        coin: "border-amber-400/40 bg-amber-500/10 text-amber-600 dark:text-amber-400",
        diamond: "border-cyan-400/40 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
        flame: "border-orange-500/30 bg-orange-500/10 text-orange-600 dark:text-orange-400",
        cefr: "border-primary/30 bg-primary/10 text-primary font-mono",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
