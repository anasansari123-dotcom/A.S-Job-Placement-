"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import {
  forwardRef,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "gold";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  children: ReactNode;
  className?: string;
  loading?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-navy text-white hover:bg-navy-400 shadow-soft hover:shadow-soft-lg",
  secondary:
    "bg-white text-navy border border-navy/15 hover:border-gold hover:text-gold",
  outline: "border-2 border-gold text-gold hover:bg-gold hover:text-navy",
  ghost: "text-navy hover:bg-navy/5 dark:text-white dark:hover:bg-white/10",
  gold: "bg-gold-gradient text-navy font-semibold shadow-gold hover:brightness-105",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm md:text-base",
  lg: "px-8 py-4 text-base md:text-lg",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      href,
      children,
      className,
      loading,
      disabled,
      type = "button",
      ...props
    },
    ref
  ) => {
    const classes = cn(
      "relative inline-flex items-center justify-center gap-2 rounded-xl font-display font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none overflow-hidden",
      variants[variant],
      sizes[size],
      className
    );

    const content = (
      <>
        {loading && (
          <span className="absolute inset-0 flex items-center justify-center bg-inherit">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
          </span>
        )}
        <span
          className={cn(
            "inline-flex items-center justify-center gap-2",
            loading && "opacity-0",
          )}
        >
          {children}
        </span>
      </>
    );

    if (href) {
      const external =
        href.startsWith("http") ||
        href.startsWith("tel:") ||
        href.startsWith("mailto:");

      const fullWidth =
        className?.includes("w-full") || className?.includes("flex-1");

      if (external) {
        return (
          <a
            href={href}
            className={cn(classes, fullWidth && "w-full")}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            {content}
          </a>
        );
      }

      return (
        <Link href={href} className={cn(classes, fullWidth && "w-full")}>
          {content}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        type={type}
        className={classes}
        disabled={disabled || loading}
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";
