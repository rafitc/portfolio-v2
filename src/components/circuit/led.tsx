import { cn } from "@/lib/utils";

interface LedProps {
  mode?: "off" | "on" | "blink" | "pulse";
  className?: string;
}

/** A small LED dot. Animations only run when the visitor allows motion. */
export function Led({ mode = "on", className }: LedProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block size-2.5 shrink-0 rounded-full transition-all duration-500",
        mode === "off"
          ? "bg-muted-foreground/30"
          : "bg-led shadow-[0_0_6px_1px_hsl(var(--led)/0.6)]",
        mode === "blink" && "motion-safe:animate-led-blink",
        mode === "pulse" && "motion-safe:animate-led-pulse",
        className
      )}
    />
  );
}
