"use client";

import { Led } from "@/components/circuit/led";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

export interface TimelineEntry {
  key: string;
  title: string;
  subtitle?: string;
  href?: string;
  logoUrl: string;
  period: string;
  location?: string;
  description?: string;
  current?: boolean;
}

/** Vertical copper trace; each entry is a solder pad whose LED lights up as it scrolls into view. */
export function CircuitTimeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="relative">
      {entries.map((entry, i) => (
        <TimelineItem
          key={entry.key}
          entry={entry}
          last={i === entries.length - 1}
        />
      ))}
    </ol>
  );
}

function TimelineItem({ entry, last }: { entry: TimelineEntry; last: boolean }) {
  const ref = React.useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [open, setOpen] = React.useState(false);

  return (
    <li ref={ref} className="relative pb-6 pl-9 last:pb-0">
      {/* trace segment down to the next pad */}
      {!last && (
        <motion.span
          aria-hidden
          className="absolute left-[11px] top-7 h-[calc(100%-1rem)] w-0.5 origin-top bg-trace/50"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: inView ? 1 : 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />
      )}
      {/* solder pad with LED */}
      <span
        aria-hidden
        className="absolute left-0 top-3 flex size-6 items-center justify-center rounded-full border-2 border-trace/70 bg-background"
      >
        <Led
          mode={!inView ? "off" : entry.current ? "pulse" : "on"}
          className="size-2"
        />
      </span>

      <div className="rounded-lg border bg-card/80 p-3 backdrop-blur-sm transition-colors hover:border-trace/50">
        <div className="flex items-start gap-3">
          <Avatar className="size-10 border bg-muted dark:bg-foreground">
            <AvatarImage src={entry.logoUrl} alt={entry.title} className="object-contain" />
            <AvatarFallback>{entry.title[0]}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                {entry.href ? (
                  <Link href={entry.href} target="_blank" className="hover:text-trace">
                    {entry.title}
                  </Link>
                ) : (
                  entry.title
                )}
                {entry.current && (
                  <span className="rounded border border-led/40 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-led">
                    live
                  </span>
                )}
              </h3>
              <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                {entry.period}
              </span>
            </div>
            {entry.subtitle && (
              <div className="text-xs text-muted-foreground">
                {entry.subtitle}
                {entry.location && <span> · {entry.location}</span>}
              </div>
            )}
            {entry.description && (
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-trace hover:underline"
              >
                {open ? "hide details" : "read more"}
                <ChevronRightIcon
                  className={cn("size-3 transition-transform", open && "rotate-90")}
                />
              </button>
            )}
          </div>
        </div>
        {entry.description && (
          <motion.div
            initial={false}
            animate={{ opacity: open ? 1 : 0, height: open ? "auto" : 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {entry.description.replace(/\s+/g, " ")}
            </p>
          </motion.div>
        )}
      </div>
    </li>
  );
}
