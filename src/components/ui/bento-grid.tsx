import * as React from "react";
import { cn } from "@/lib/utils";

interface BentoGridProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function BentoGrid({ className, children, ...props }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-12 gap-6 max-w-7xl mx-auto w-full",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  colSpan?: "col-span-12" | "col-span-8" | "col-span-6" | "col-span-4" | "col-span-3";
  children: React.ReactNode;
}

export function BentoCard({ colSpan = "col-span-12", className, children, ...props }: BentoCardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-border/60 bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-border",
        colSpan,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
