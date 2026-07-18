"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
  id?: string;
}

export function Card({ children, className, hover = true, glass, id }: CardProps) {
  return (
    <motion.div
      id={id}
      whileHover={hover ? { y: -6 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={cn(
        "rounded-2xl border border-navy/8 bg-white p-6 shadow-soft transition-shadow duration-300 dark:border-white/10 dark:bg-navy-800",
        hover && "hover:shadow-soft-lg",
        glass &&
          "border-white/20 bg-white/70 shadow-glass backdrop-blur-xl dark:bg-navy-800/70",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
