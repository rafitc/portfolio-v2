import { cn } from "@/lib/utils";

interface SkillChipProps {
  designator: string;
  label: string;
  items: readonly string[];
  className?: string;
}

const PINS = 8;

/** A skill group drawn as an IC package: pins on top and bottom, notch at the left. */
export function SkillChip({ designator, label, items, className }: SkillChipProps) {
  return (
    <div className={cn("relative px-1 py-2", className)}>
      <Pins position="top" />
      <div className="relative rounded-md border border-trace/40 bg-card/90 p-3 shadow-sm">
        <span
          aria-hidden
          className="absolute -left-px top-1/2 h-4 w-2 -translate-y-1/2 rounded-r-full border border-l-0 border-trace/40 bg-background"
        />
        <div className="mb-2 flex items-center gap-2 pl-2 font-mono text-[11px] uppercase tracking-wider">
          <span className="text-trace">{designator}</span>
          <span className="text-muted-foreground">{label}</span>
        </div>
        <ul className="flex flex-wrap gap-1.5 pl-2">
          {items.map((item) => (
            <li
              key={item}
              className="rounded border bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
      <Pins position="bottom" />
    </div>
  );
}

function Pins({ position }: { position: "top" | "bottom" }) {
  return (
    <div
      aria-hidden
      className={cn(
        "absolute inset-x-6 flex justify-between",
        position === "top" ? "top-0" : "bottom-0"
      )}
    >
      {Array.from({ length: PINS }).map((_, i) => (
        <span key={i} className="h-2 w-1.5 rounded-[1px] bg-trace/40" />
      ))}
    </div>
  );
}
