import * as React from "react";
import { cn } from "@/lib/utils/cn";

const headingStyles = {
  h1: "text-4xl font-semibold leading-tight tracking-[-0.02em] sm:text-5xl lg:text-6xl",
  h2: "text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl",
  h3: "text-2xl font-semibold leading-snug tracking-[-0.01em]",
};

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3";
  size?: "xl" | "lg" | "md";
}

function Heading({
  as: Component = "h2",
  size = "lg",
  className,
  ...props
}: HeadingProps) {
  const sizeClass =
    size === "xl"
      ? headingStyles.h1
      : size === "md"
        ? headingStyles.h3
        : headingStyles.h2;

  return (
    <Component
      className={cn("text-stone-950", sizeClass, className)}
      {...props}
    />
  );
}

export { Heading };
