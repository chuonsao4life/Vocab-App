import * as React from "react";
import { cn } from "@/lib/utils";

interface KeyboardBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  shortcut: string;
}

export function KeyboardBadge({ shortcut, className, ...props }: KeyboardBadgeProps) {
  return (
    <kbd
      className={cn(
        "inline-flex h-5 items-center justify-center rounded-md border border-border/80 bg-muted/60 px-1.5 font-mono text-[10px] font-bold text-muted-foreground shadow-[0_1px_0_1px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_0_1px_rgba(255,255,255,0.08)] select-none",
        className
      )}
      {...props}
    >
      {shortcut}
    </kbd>
  );
}
