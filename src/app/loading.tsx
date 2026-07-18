export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-14 w-14">
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-navy/10 border-t-gold" />
        </div>
        <p className="font-display text-sm font-semibold tracking-wide text-navy dark:text-gold">
          AS Job Placement
        </p>
      </div>
    </div>
  );
}
