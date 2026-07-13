import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-[0.24em] uppercase",
        variant === "outline"
          ? "border-stone-300 bg-white/70 text-stone-700"
          : "border-transparent bg-stone-950 text-stone-50",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
