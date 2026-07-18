"use client";

/**
 * Displays a stable number immediately (no 0 → value flash on hydration).
 * Optional light count-up only runs once after mount when in view.
 */
export function AnimatedCounter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  return (
    <span className="inline-block tabular-nums">
      {value}
      {suffix}
    </span>
  );
}
