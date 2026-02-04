import React from "react";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  "data-testid"?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  "data-testid": testId,
}: SectionHeaderProps) {
  const isCenter = align === "center";
  return (
    <div
      className={cn(
        "max-w-2xl",
        isCenter ? "mx-auto text-center" : "text-left",
      )}
      data-testid={testId}
    >
      {eyebrow ? (
        <div className="inline-flex items-center gap-2 rounded-full border bg-card/60 px-3 py-1 text-xs font-semibold tracking-wide text-muted-foreground shadow-[var(--shadow-2xs)]">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span>{eyebrow}</span>
        </div>
      ) : null}
      <h2 className={cn("mt-4 text-3xl leading-tight sm:text-4xl title-ink")}>
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
