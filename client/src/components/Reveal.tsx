import React, { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils";

type RevealProps = React.HTMLAttributes<HTMLDivElement> & {
  once?: boolean;
  delayMs?: number;
  threshold?: number;
  rootMargin?: string;
  "data-testid"?: string;
};

export default function Reveal({
  once = true,
  delayMs = 0,
  threshold = 0.15,
  rootMargin = "0px 0px -10% 0px",
  className,
  children,
  ...props
}: RevealProps) {
  const id = useId();
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.style.transitionDelay = `${delayMs}ms`;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).setAttribute("data-revealed", "true");
            if (once) obs.unobserve(e.target);
          } else if (!once) {
            (e.target as HTMLElement).setAttribute("data-revealed", "false");
          }
        }
      },
      { threshold, rootMargin },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [delayMs, once, rootMargin, threshold]);

  return (
    <div
      ref={ref}
      id={id}
      className={cn("reveal", className)}
      data-revealed="false"
      {...props}
    >
      {children}
    </div>
  );
}
