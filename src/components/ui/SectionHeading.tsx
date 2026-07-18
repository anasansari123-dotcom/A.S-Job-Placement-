"use client";

import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/shared/Motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  light,
}: SectionHeadingProps) {
  return (
    <FadeIn
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "mx-auto max-w-3xl text-center",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "mb-3 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold md:text-sm",
            light && "text-accent"
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl lg:text-5xl",
          light ? "text-white" : "text-navy dark:text-white"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed md:text-lg",
            light ? "text-white/80" : "text-ink/70 dark:text-slate-300"
          )}
        >
          {description}
        </p>
      )}
    </FadeIn>
  );
}
