import React from "react";
import { cn } from "@/lib/utils";

type AnchorLinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: `#${string}`;
  offsetPx?: number;
};

export default function AnchorLink({
  href,
  offsetPx = 84,
  className,
  onClick,
  children,
  ...props
}: AnchorLinkProps) {
  return (
    <a
      href={href}
      className={cn(className)}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;

        const id = href.replace("#", "");
        const el = document.getElementById(id);
        if (!el) return;

        e.preventDefault();
        const rect = el.getBoundingClientRect();
        const y = rect.top + window.scrollY - offsetPx;
        window.scrollTo({ top: y, behavior: "smooth" });
        history.replaceState(null, "", href);
      }}
      {...props}
    >
      {children}
    </a>
  );
}
