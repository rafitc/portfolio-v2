import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  title: string;
  className?: string;
}

/** Heading styled as a silkscreen label followed by a copper trace. */
export function SectionHeading({ index, title, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="font-mono text-xs text-trace">{`// ${index}`}</span>
      <h2 className="text-xl font-bold tracking-tight">{title}</h2>
      <span aria-hidden className="relative h-px flex-1 bg-trace/40">
        <span className="absolute -right-1 -top-[3px] size-[7px] rounded-full border border-trace/60 bg-background" />
      </span>
    </div>
  );
}
