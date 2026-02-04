import { useEffect, useMemo, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import SiteContainer from "@/components/SiteContainer";
import BrandMark from "@/components/BrandMark";
import AnchorLink from "@/components/AnchorLink";
import { Button } from "@/components/ui/button";

type NavItem = { label: string; href: `#${string}`; testId: string };

export default function MarketingNav() {
  const items: NavItem[] = useMemo(
    () => [
      { label: "About", href: "#about", testId: "nav-about" },
      { label: "Products", href: "#products", testId: "nav-products" },
      { label: "Our Farm", href: "#farm", testId: "nav-farm" },
      { label: "Why Us", href: "#why", testId: "nav-why" },
      { label: "Testimonials", href: "#testimonials", testId: "nav-testimonials" },
      { label: "Contact", href: "#contact", testId: "nav-contact" },
    ],
    [],
  );

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div
      className={cn(
        "sticky top-0 z-40 w-full",
        scrolled ? "bg-background/70 backdrop-blur-xl" : "bg-transparent",
      )}
      data-testid="navbar"
    >
      <div className={cn(scrolled ? "border-b shadow-[var(--shadow-xs)]" : "")}>
        <SiteContainer className="py-3">
          <div className="flex items-center justify-between gap-3">
            <AnchorLink
              href="#top"
              offsetPx={72}
              className="rounded-xl ring-farm"
              data-testid="nav-home"
              aria-label="Go to top"
              onClick={() => setOpen(false)}
            >
              <BrandMark compact />
            </AnchorLink>

            <div className="hidden items-center gap-1 md:flex">
              {items.map((it) => (
                <AnchorLink
                  key={it.href}
                  href={it.href}
                  offsetPx={84}
                  data-testid={it.testId}
                  onClick={() => setOpen(false)}
                  className="
                    rounded-full px-4 py-2 text-sm font-semibold text-foreground/80
                    transition-all duration-300 ease-out
                    hover:bg-muted hover:text-foreground
                    focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15
                  "
                >
                  {it.label}
                </AnchorLink>
              ))}
              <AnchorLink
                href="#contact"
                offsetPx={84}
                data-testid="nav-cta"
                onClick={() => setOpen(false)}
                className="ml-2"
              >
                <Button
                  type="button"
                  className="
                    btn-sheen rounded-full px-5
                    bg-gradient-to-b from-primary to-primary/85
                    shadow-[var(--shadow-sm)] shadow-primary/10
                    hover:shadow-[var(--shadow-md)] hover:shadow-primary/15
                    transition-all duration-300 ease-out
                  "
                  data-testid="nav-cta-button"
                  onClick={() => {
                    /* handled by AnchorLink */
                  }}
                >
                  Order Fresh
                </Button>
              </AnchorLink>
            </div>

            <Button
              type="button"
              variant="outline"
              className="
                md:hidden rounded-xl border-border/70 bg-card/60
                shadow-[var(--shadow-2xs)]
                hover:bg-card hover:-translate-y-0.5
                transition-all duration-300 ease-out
              "
              data-testid="nav-hamburger"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>

          <div
            className={cn(
              "md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out",
              open ? "max-h-[360px] opacity-100" : "max-h-0 opacity-0",
            )}
            data-testid="nav-mobile-panel"
          >
            <div className="mt-3 rounded-2xl border bg-card/70 p-2 shadow-[var(--shadow-sm)] grain">
              <div className="flex flex-col">
                {items.map((it) => (
                  <AnchorLink
                    key={it.href}
                    href={it.href}
                    offsetPx={92}
                    data-testid={`${it.testId}-mobile`}
                    onClick={() => setOpen(false)}
                    className="
                      rounded-xl px-4 py-3 text-sm font-semibold
                      text-foreground/85
                      transition-all duration-300 ease-out
                      hover:bg-muted hover:text-foreground
                      focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15
                    "
                  >
                    {it.label}
                  </AnchorLink>
                ))}
                <AnchorLink
                  href="#contact"
                  offsetPx={92}
                  data-testid="nav-cta-mobile"
                  onClick={() => setOpen(false)}
                  className="p-2"
                >
                  <Button
                    className="w-full btn-sheen rounded-xl bg-gradient-to-b from-primary to-primary/85 shadow-[var(--shadow-sm)]"
                    data-testid="nav-cta-mobile-button"
                    onClick={() => {
                      /* handled by AnchorLink */
                    }}
                  >
                    Order Fresh
                  </Button>
                </AnchorLink>
              </div>
            </div>
          </div>
        </SiteContainer>
      </div>
    </div>
  );
}
