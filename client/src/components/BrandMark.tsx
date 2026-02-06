import { Leaf } from "lucide-react";

export default function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className="inline-flex items-center gap-3"
      data-testid={compact ? "brandmark-compact" : "brandmark"}
    >
      <div className="relative grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-primary to-primary/75 shadow-[var(--shadow-sm)] ring-1 ring-white/25">
        <Leaf className="h-5 w-5 text-primary-foreground" />
        <span className="pointer-events-none absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full bg-accent ring-2 ring-background" />
      </div>
      <div className="leading-tight">
        <div className="text-base font-bold tracking-tight">
          Nadim <span className="text-primary"> Dairy Farm </span>
        </div>
        {!compact ? (
          <div className="text-xs text-muted-foreground">
            Fresh dairy • Rural elegance
          </div>
        ) : null}
      </div>
    </div>
  );
}
