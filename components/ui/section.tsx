import * as React from "react";
import { cn } from "@/lib/utils/cn";

export type SectionProps = React.HTMLAttributes<HTMLElement>;

function Section({ className, ...props }: SectionProps) {
  return <section className={cn("w-full", className)} {...props} />;
}

export { Section };
