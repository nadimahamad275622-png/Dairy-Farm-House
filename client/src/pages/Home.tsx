import { useMemo, useState } from "react";
import {
  BadgeCheck,
  Droplets,
  Fence,
  Flower2,
  Leaf,
  MapPin,
  Milk,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  Timer,
  Tractor,
} from "lucide-react";
import Seo from "@/components/Seo";
import SiteContainer from "@/components/SiteContainer";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import AnchorLink from "@/components/AnchorLink";
import WhatsAppFab from "@/components/WhatsAppFab";
import MarketingNav from "@/components/MarketingNav";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

type Product = {
  name: string;
  description: string;
  badge: string;
  icon: React.ReactNode;
};

type Feature = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

type Testimonial = {
  name: string;
  location: string;
  quote: string;
  rating: number;
};

function StatPill({
  icon,
  label,
  value,
  testId,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  testId: string;
}) {
  return (
    <div
      className="
        glass grain rounded-2xl px-4 py-3 shadow-[var(--shadow-sm)]
        transition-all duration-300 ease-out
        hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]
      "
      data-testid={testId}
    >
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-b from-muted to-card ring-1 ring-border/70 shadow-[var(--shadow-2xs)]">
          <div className="text-primary">{icon}</div>
        </div>
        <div className="leading-tight">
          <div className="text-xs font-semibold text-muted-foreground">{label}</div>
          <div className="text-sm font-bold">{value}</div>
        </div>
      </div>
    </div>
  );
}

function PlaceholderPhoto({
  label,
  testId,
  className,
}: {
  label: string;
  testId: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border bg-gradient-to-br from-card via-card to-muted shadow-[var(--shadow-sm)]",
        className,
      )}
      data-testid={testId}
      role="img"
      aria-label={label}
    >
      <div className="absolute inset-0 opacity-90 mesh-bg" />
      <div className="absolute inset-0 grain" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/10 via-transparent to-background/0" />
      <div className="relative p-4">
        <div className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs font-semibold text-foreground/80 shadow-[var(--shadow-2xs)]">
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          <span>{label}</span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { toast } = useToast();
  const products: Product[] = useMemo(
    () => [
      {
        name: "Farm-Fresh Milk",
        description: "Morning-milked, gently chilled, and delivered with care.",
        badge: "Signature",
        icon: <Milk className="h-5 w-5" />,
      },
      {
        name: "Creamy Yogurt",
        description: "Thick, cultured goodness—plain or lightly sweetened.",
        badge: "Small-batch",
        icon: <Droplets className="h-5 w-5" />,
      },
      {
        name: "Artisan Ghee",
        description: "Golden, aromatic ghee—slow-cooked for depth of flavor.",
        badge: "Traditional",
        icon: <Star className="h-5 w-5" />,
      },
      {
        name: "Paneer Blocks",
        description: "Soft, protein-rich paneer—perfect for curries & grills.",
        badge: "Chef-loved",
        icon: <BadgeCheck className="h-5 w-5" />,
      },
      {
        name: "Cultured Buttermilk",
        description: "Refreshing, lightly salted—ideal for warm afternoons.",
        badge: "Seasonal",
        icon: <Flower2 className="h-5 w-5" />,
      },
      {
        name: "Farm Butter",
        description: "Whipped, silky, and clean—made from our cream.",
        badge: "Limited",
        icon: <ShieldCheck className="h-5 w-5" />,
      },
    ],
    [],
  );

  const features: Feature[] = useMemo(
    () => [
      {
        title: "Ethical animal care",
        description: "Comfort-first routines, clean barns, and gentle handling—always.",
        icon: <Fence className="h-5 w-5" />,
      },
      {
        title: "Same-day freshness",
        description: "Cold-chain care from farm to door so taste stays honest.",
        icon: <Timer className="h-5 w-5" />,
      },
      {
        title: "No shortcuts",
        description: "No fillers, no gimmicks—just simple ingredients done right.",
        icon: <Leaf className="h-5 w-5" />,
      },
      {
        title: "Local & traceable",
        description: "Know where your dairy comes from—straight from Nadim Dairy Farm .",
        icon: <MapPin className="h-5 w-5" />,
      },
      {
        title: "Craft + quality checks",
        description: "Small batches with consistent standards across every product.",
        icon: <Tractor className="h-5 w-5" />,
      },
    ],
    [],
  );

  const testimonials: Testimonial[] = useMemo(
    () => [
      {
        name: "Ayesha K.",
        location: "Neighborhood Market",
        quote:
          "Their milk tastes like my childhood—clean, rich, and never watery. The delivery is always on time.",
        rating: 5,
      },
      {
        name: "Imran S.",
        location: "Home Chef",
        quote:
          "Paneer holds shape beautifully and the ghee aroma is incredible. You can tell it’s made with care.",
        rating: 5,
      },
      {
        name: "Sara N.",
        location: "Family of 4",
        quote:
          "We switched for the yogurt and stayed for everything else. Smooth, fresh, and consistently great.",
        rating: 5,
      },
    ],
    [],
  );

  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sending, setSending] = useState(false);

  const canSubmit =
    form.name.trim().length >= 2 &&
    form.phone.trim().length >= 6 &&
    form.message.trim().length >= 8;

  async function onSubmitContact() {
    setSending(true);
    try {
      // Local-only simulated success
      await new Promise((r) => setTimeout(r, 700));
      toast({
        title: "Message received",
        description:
          "Thanks for reaching out. We'll get back to you shortly with availability and pricing.",
      });
      setForm({ name: "", phone: "", message: "" });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="min-h-screen" id="top" data-testid="page-home">
      <Seo
        title="Nadim Dairy Farm  — Fresh Dairy, Rural Elegance"
        description="Premium rural-elegant dairy brand: farm-fresh milk, yogurt, ghee, paneer, and more. Ethically cared animals, small-batch craft, same-day freshness."
      />

      <MarketingNav />
      <WhatsAppFab />

      {/* HERO */}
      <section
        className="relative overflow-hidden"
        aria-label="Hero"
        data-testid="section-hero"
      >
        <div className="absolute inset-0 mesh-bg" />
        <div className="absolute inset-0 grain" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/10 to-background" />

        <SiteContainer className="relative py-16 sm:py-20 md:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6" data-testid="hero-left" delayMs={0}>
              <div className="inline-flex items-center gap-2 rounded-full border bg-card/70 px-3 py-1 text-xs font-semibold text-muted-foreground shadow-[var(--shadow-2xs)]">
                <Sprout className="h-3.5 w-3.5 text-primary" />
                <span data-testid="hero-kicker">From our farm to your table</span>
              </div>

              <h1
                className="mt-5 text-4xl leading-[1.03] sm:text-5xl md:text-6xl"
                data-testid="hero-title"
              >
                Rural elegance in every{" "}
                <span className="title-ink">drop</span>.
              </h1>

              <p
                className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
                data-testid="hero-subtitle"
              >
                Nadim Dairy Farm  brings you premium, farm-fresh dairy crafted with
                care—clean ingredients, ethical routines, and a freshness you can
                taste.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <AnchorLink href="#products" offsetPx={84} data-testid="hero-cta-products">
                  <Button
                    data-testid="hero-button-products"
                    className="
                      btn-sheen w-full rounded-2xl px-6 py-6 sm:w-auto
                      bg-gradient-to-b from-primary to-primary/85
                      text-primary-foreground shadow-[var(--shadow-md)] shadow-primary/15
                      hover:-translate-y-0.5 hover:shadow-[var(--shadow-lg)] hover:shadow-primary/20
                      active:translate-y-0
                      transition-all duration-300 ease-out
                    "
                    onClick={() => {
                      /* handled by AnchorLink */
                    }}
                  >
                    Explore Products
                  </Button>
                </AnchorLink>

                <AnchorLink href="#contact" offsetPx={84} data-testid="hero-cta-contact">
                  <Button
                    data-testid="hero-button-contact"
                    variant="outline"
                    className="
                      w-full rounded-2xl px-6 py-6 sm:w-auto
                      border-border/70 bg-card/60
                      shadow-[var(--shadow-sm)]
                      hover:bg-card hover:-translate-y-0.5
                      transition-all duration-300 ease-out
                    "
                    onClick={() => {
                      /* handled by AnchorLink */
                    }}
                  >
                    Contact & Order
                  </Button>
                </AnchorLink>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3" data-testid="hero-stats">
                <StatPill
                  testId="hero-stat-fresh"
                  icon={<Droplets className="h-5 w-5" />}
                  label="Freshness"
                  value="Same-day chill"
                />
                <StatPill
                  testId="hero-stat-ethics"
                  icon={<Fence className="h-5 w-5" />}
                  label="Care"
                  value="Comfort-first"
                />
                <StatPill
                  testId="hero-stat-batch"
                  icon={<Sparkles className="h-5 w-5" />}
                  label="Craft"
                  value="Small-batch"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" data-testid="hero-right" delayMs={120}>
              <div className="relative">
                <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/20 via-primary/10 to-transparent blur-2xl" />
                <div className="relative rounded-[2rem] border bg-card/70 shadow-[var(--shadow-lg)] grain overflow-hidden">
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-semibold text-muted-foreground">
                          Today’s batch
                        </div>
                        <div className="mt-1 text-2xl font-bold title-ink" data-testid="hero-card-title">
                          Morning Collection
                        </div>
                      </div>
                      <div className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-foreground/80 ring-1 ring-border/70">
                        <span className="h-2 w-2 rounded-full bg-primary" />
                        <span data-testid="hero-card-status">Available</span>
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl border bg-background/60 p-4 shadow-[var(--shadow-2xs)]">
                        <div className="text-xs font-semibold text-muted-foreground">
                          Milk
                        </div>
                        <div className="mt-1 text-lg font-bold" data-testid="hero-card-milk">
                          100% fresh
                        </div>
                        <div className="mt-2 inline-flex items-center gap-2 text-xs text-muted-foreground">
                          <ShieldCheck className="h-4 w-4 text-primary" />
                          Hygienic handling
                        </div>
                      </div>

                      <div className="rounded-2xl border bg-background/60 p-4 shadow-[var(--shadow-2xs)]">
                        <div className="text-xs font-semibold text-muted-foreground">
                          Yogurt
                        </div>
                        <div className="mt-1 text-lg font-bold" data-testid="hero-card-yogurt">
                          Thick & smooth
                        </div>
                        <div className="mt-2 inline-flex items-center gap-2 text-xs text-muted-foreground">
                          <Sparkles className="h-4 w-4 text-accent" />
                          Small-batch culture
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 rounded-2xl border bg-gradient-to-br from-muted to-background p-4 shadow-[var(--shadow-sm)]">
                      <div className="flex items-start gap-3">
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 ring-1 ring-primary/15">
                          <Quote className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold" data-testid="hero-quote-title">
                            Farm promise
                          </div>
                          <p className="mt-1 text-sm leading-relaxed text-muted-foreground" data-testid="hero-quote">
                            “We keep it simple—clean feed, calm routines, careful
                            handling. The result is dairy that feels like home.”
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="h-20 bg-gradient-to-r from-primary/20 via-accent/20 to-transparent" />
                </div>
              </div>
            </Reveal>
          </div>
        </SiteContainer>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-16 sm:py-20" data-testid="section-about">
        <SiteContainer>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5" data-testid="about-header">
              <SectionHeader
                eyebrow="Our story"
                title="A farm-house rhythm, refined for modern life."
                description="We’re a family-run farm committed to honest dairy—no shortcuts, no compromises. Just mindful routines, clean handling, and a taste that speaks for itself."
                data-testid="about-section-header"
              />
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <AnchorLink href="#farm" offsetPx={84} data-testid="about-link-farm">
                  <Button
                    data-testid="about-button-farm"
                    className="btn-sheen w-full rounded-2xl bg-gradient-to-b from-primary to-primary/85 px-6 py-6 shadow-[var(--shadow-sm)] transition-all duration-300 ease-out hover:-translate-y-0.5"
                    onClick={() => {
                      /* handled by AnchorLink */
                    }}
                  >
                    See Our Farm
                  </Button>
                </AnchorLink>
                <AnchorLink href="#contact" offsetPx={84} data-testid="about-link-contact">
                  <Button
                    data-testid="about-button-contact"
                    variant="outline"
                    className="w-full rounded-2xl px-6 py-6 border-border/70 bg-card/60 shadow-[var(--shadow-sm)] hover:bg-card hover:-translate-y-0.5 transition-all duration-300 ease-out"
                    onClick={() => {
                      /* handled by AnchorLink */
                    }}
                  >
                    Ask a Question
                  </Button>
                </AnchorLink>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" data-testid="about-cards" delayMs={120}>
              <div className="grid gap-4 sm:grid-cols-2">
                <Card className="rounded-3xl border bg-card/70 p-6 shadow-[var(--shadow-sm)] grain">
                  <div className="flex items-start gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 ring-1 ring-primary/15">
                      <ShieldCheck className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-lg font-bold" data-testid="about-card-1-title">
                        Clean handling, consistent checks
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground" data-testid="about-card-1-body">
                        From collection to packaging, we maintain a careful chill
                        and cleanliness routine so every batch stays fresh.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="rounded-3xl border bg-card/70 p-6 shadow-[var(--shadow-sm)] grain">
                  <div className="flex items-start gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/15 ring-1 ring-accent/25">
                      <Flower2 className="h-6 w-6 text-accent-foreground" />
                    </div>
                    <div>
                      <div className="text-lg font-bold" data-testid="about-card-2-title">
                        Taste-first craft
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground" data-testid="about-card-2-body">
                        We keep ingredients minimal and processes traditional—so
                        flavor stays natural and nourishing.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="rounded-3xl border bg-card/70 p-6 shadow-[var(--shadow-sm)] grain sm:col-span-2">
                  <div className="flex items-start gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-muted ring-1 ring-border/70">
                      <Tractor className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-lg font-bold" data-testid="about-card-3-title">
                        A calm farm is a better farm
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground" data-testid="about-card-3-body">
                        Ethical routines matter. Our animals are cared for with
                        steady schedules, clean spaces, and gentle handling—because
                        quality begins with wellbeing.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </Reveal>
          </div>
        </SiteContainer>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="py-16 sm:py-20" data-testid="section-products">
        <SiteContainer>
          <div className="flex flex-col gap-8">
            <Reveal data-testid="products-header">
              <SectionHeader
                eyebrow="Our products"
                title="Six essentials, crafted the farm-house way."
                description="Balanced, clean flavors—made in small batches and handled with care. Perfect for everyday nourishment and special meals."
                align="center"
                data-testid="products-section-header"
              />
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="products-grid">
              {products.map((p, idx) => (
                <Reveal key={p.name} delayMs={idx * 70} data-testid={`product-${idx}`}>
                  <Card
                    className="
                      group relative overflow-hidden rounded-3xl border
                      bg-card/70 p-6 shadow-[var(--shadow-sm)]
                      transition-all duration-300 ease-out
                      hover:-translate-y-1 hover:shadow-[var(--shadow-md)]
                    "
                    data-testid={`product-card-${idx}`}
                  >
                    <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="absolute -right-24 -top-24 h-60 w-60 rounded-full bg-primary/12 blur-3xl" />
                      <div className="absolute -left-24 -bottom-24 h-60 w-60 rounded-full bg-accent/14 blur-3xl" />
                    </div>

                    <div className="relative">
                      <div className="flex items-center justify-between gap-4">
                        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-b from-muted to-background ring-1 ring-border/70 shadow-[var(--shadow-2xs)]">
                          <div className="text-primary" data-testid={`product-icon-${idx}`}>
                            {p.icon}
                          </div>
                        </div>
                        <Badge
                          className="rounded-full px-3 py-1 text-xs font-semibold bg-accent/25 text-accent-foreground border border-accent/20"
                          data-testid={`product-badge-${idx}`}
                        >
                          {p.badge}
                        </Badge>
                      </div>

                      <div className="mt-5 text-xl font-bold" data-testid={`product-name-${idx}`}>
                        {p.name}
                      </div>
                      <p
                        className="mt-2 text-sm leading-relaxed text-muted-foreground"
                        data-testid={`product-desc-${idx}`}
                      >
                        {p.description}
                      </p>

                      <div className="mt-6 flex items-center justify-between gap-3">
                        <div className="text-xs font-semibold text-muted-foreground">
                          Availability varies
                        </div>
                        <AnchorLink href="#contact" offsetPx={84} data-testid={`product-order-link-${idx}`}>
                          <Button
                            size="sm"
                            className="
                              btn-sheen rounded-full
                              bg-gradient-to-b from-primary to-primary/85
                              shadow-[var(--shadow-2xs)]
                              transition-all duration-300 ease-out
                              hover:-translate-y-0.5
                            "
                            data-testid={`product-order-button-${idx}`}
                            onClick={() => {
                              /* handled by AnchorLink */
                            }}
                          >
                            Order
                          </Button>
                        </AnchorLink>
                      </div>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </SiteContainer>
      </section>

      {/* OUR FARM */}
      <section id="farm" className="py-16 sm:py-20" data-testid="section-farm">
        <SiteContainer>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5" data-testid="farm-header">
              <SectionHeader
                eyebrow="Our farm"
                title="A place where calm routines make better dairy."
                description="We focus on comfort, cleanliness, and careful handling—supported by simple, repeatable processes that keep quality consistent."
                data-testid="farm-section-header"
              />

              <div className="mt-7 grid gap-3">
                {[
                  { icon: <Fence className="h-5 w-5" />, t: "Clean barns & fresh air" },
                  { icon: <Sprout className="h-5 w-5" />, t: "Mindful feed & hydration" },
                  { icon: <ShieldCheck className="h-5 w-5" />, t: "Hygiene-first milking" },
                ].map((row, i) => (
                  <div
                    key={row.t}
                    className="flex items-center gap-3 rounded-2xl border bg-card/60 px-4 py-3 shadow-[var(--shadow-2xs)]"
                    data-testid={`farm-bullet-${i}`}
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 ring-1 ring-primary/15 text-primary">
                      {row.icon}
                    </span>
                    <span className="text-sm font-semibold">{row.t}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" data-testid="farm-gallery" delayMs={120}>
              <div className="grid gap-6 sm:grid-cols-2">

  {/* Card 1 */}
  <div className="relative rounded-3xl overflow-hidden shadow-lg group">
    <img
      src="/img1.png.png"
      alt="Sunrise collection"
      className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
    <div className="absolute top-4 left-4 bg-white/80 backdrop-blur px-4 py-2 rounded-full text-sm font-semibold shadow">
      ✨ Sunrise collection
    </div>
  </div>

  {/* Card 2 */}
  <div className="relative rounded-3xl overflow-hidden shadow-lg group">
    <img
      src="/img2.png"
      alt="Clean handling station"
      className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
    <div className="absolute top-4 left-4 bg-white/80 backdrop-blur px-4 py-2 rounded-full text-sm font-semibold shadow">
      ✨ Clean handling station
    </div>
  </div>

  {/* Card 3 */}
  <div className="relative rounded-3xl overflow-hidden shadow-lg group">
    <img
      src="/img3.png"
      alt="Comfort-first barns"
      className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
    <div className="absolute top-4 left-4 bg-white/80 backdrop-blur px-4 py-2 rounded-full text-sm font-semibold shadow">
      ✨ Comfort-first barns
    </div>
  </div>

  {/* Card 4 */}
  <div className="relative rounded-3xl overflow-hidden shadow-lg group">
    <img
      src="/img4.png"
      alt="Small-batch kitchen"
      className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
    <div className="absolute top-4 left-4 bg-white/80 backdrop-blur px-4 py-2 rounded-full text-sm font-semibold shadow">
      ✨ Small-batch kitchen
    </div>
  </div>

</div>

            </Reveal>
          </div>
        </SiteContainer>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why" className="py-16 sm:py-20" data-testid="section-why">
        <SiteContainer>
          <Reveal data-testid="why-header">
            <SectionHeader
              eyebrow="Why choose us"
              title="Simple values. Remarkable consistency."
              description="The difference is in the details—daily routines, small batches, and a careful chill from start to finish."
              align="center"
              data-testid="why-section-header"
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5" data-testid="why-grid">
            {features.map((f, idx) => (
              <Reveal key={f.title} delayMs={idx * 60} data-testid={`why-feature-${idx}`}>
                <Card
                  className="
                    h-full rounded-3xl border bg-card/70 p-6 shadow-[var(--shadow-sm)]
                    transition-all duration-300 ease-out
                    hover:-translate-y-1 hover:shadow-[var(--shadow-md)]
                  "
                  data-testid={`why-feature-card-${idx}`}
                >
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-b from-muted to-background ring-1 ring-border/70 shadow-[var(--shadow-2xs)] text-primary">
                    {f.icon}
                  </div>
                  <div className="mt-4 text-base font-bold" data-testid={`why-feature-title-${idx}`}>
                    {f.title}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground" data-testid={`why-feature-desc-${idx}`}>
                    {f.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </SiteContainer>
      </section>

      {/* TESTIMONIALS */}
      <section
        id="testimonials"
        className="py-16 sm:py-20"
        data-testid="section-testimonials"
      >
        <SiteContainer>
          <Reveal data-testid="testimonials-header">
            <SectionHeader
              eyebrow="Testimonials"
              title="Trusted by families, loved by cooks."
              description="Real words from real customers—because consistency is earned, not claimed."
              align="center"
              data-testid="testimonials-section-header"
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3" data-testid="testimonials-grid">
            {testimonials.map((t, idx) => (
              <Reveal key={t.name} delayMs={idx * 90} data-testid={`testimonial-${idx}`}>
                <Card
                  className="relative overflow-hidden rounded-3xl border bg-card/70 p-7 shadow-[var(--shadow-sm)] grain"
                  data-testid={`testimonial-card-${idx}`}
                >
                  <div className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
                  <div className="relative">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-base font-bold" data-testid={`testimonial-name-${idx}`}>
                          {t.name}
                        </div>
                        <div className="text-xs font-semibold text-muted-foreground" data-testid={`testimonial-location-${idx}`}>
                          {t.location}
                        </div>
                      </div>
                      <div className="flex items-center gap-1" data-testid={`testimonial-rating-${idx}`}>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              "h-4 w-4",
                              i < t.rating ? "text-accent" : "text-muted-foreground/30",
                            )}
                            fill={i < t.rating ? "currentColor" : "none"}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex items-start gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-2xl bg-accent/15 ring-1 ring-accent/25">
                        <Quote className="h-5 w-5 text-accent-foreground" />
                      </div>
                      <p className="text-sm leading-relaxed text-foreground/85" data-testid={`testimonial-quote-${idx}`}>
                        {t.quote}
                      </p>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </SiteContainer>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16 sm:py-20" data-testid="section-contact">
        <SiteContainer>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5" data-testid="contact-left">
              <SectionHeader
                eyebrow="Contact"
                title="Tell us what you need—freshness is a message away."
                description="Send your name, phone, and message. We’ll reply with availability, delivery timing, and pricing."
                data-testid="contact-section-header"
              />

              <div className="mt-7 grid gap-3">
                <div className="flex items-center gap-3 rounded-2xl border bg-card/60 px-4 py-3 shadow-[var(--shadow-2xs)]" data-testid="contact-info-phone">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 ring-1 ring-primary/15 text-primary">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-xs font-semibold text-muted-foreground">
                      Phone
                    </div>
                    <div className="text-sm font-bold">+91 9289275622</div>
                  </div>
                </div>

                <a
  href="https://www.google.com/maps/place/NADIM+FARM+HOUSE/@26.6390952,83.672819,17z/data=!3m1!4b1!4m6!3m5!1s0x3993df00021f214f:0x3f2ec936b9b3a903!8m2!3d26.6390952!4d83.6753939!16s%2Fg%2F11wx9sr6g1?entry=ttu&g_ep=EgoyMDI2MDIwMy4wIKXMDSoASAFQAw%3D%3D"
  target="_blank"
  rel="noopener noreferrer"
  className="block"
>
  <div
    className="flex items-center gap-3 rounded-2xl border bg-card/60 px-4 py-3 shadow-[var(--shadow-2xs)] hover:bg-accent/10 transition"
    data-testid="contact-info-location"
  >
    <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 ring-1 ring-accent/25 text-accent-foreground">
      <MapPin className="h-5 w-5" />
    </span>
    <div className="leading-tight">
      <div className="text-xs font-semibold text-muted-foreground">
        Location
      </div>
      <div className="text-sm font-bold">
        Ratanpur Near Kakwal Chauraha Gauri Bazar Deoria
      </div>
    </div>
  </div>
</a>


                <div className="rounded-2xl border bg-gradient-to-br from-muted to-background p-5 shadow-[var(--shadow-sm)] grain" data-testid="contact-note">
                  <div className="flex items-start gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-primary/10 ring-1 ring-primary/15 text-primary">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">Ordering tip</div>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                        Mention your preferred delivery window and which products you’d like.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" data-testid="contact-right" delayMs={120}>
              <Card className="rounded-[2rem] border bg-card/70 p-6 sm:p-8 shadow-[var(--shadow-lg)] grain">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-muted-foreground">
                      Send a message
                    </div>
                    <div className="mt-1 text-2xl font-bold title-ink" data-testid="contact-form-title">
                      We’ll get back fast
                    </div>
                  </div>
                  <Badge
                    className="rounded-full bg-primary/10 text-primary border border-primary/15 px-3 py-1"
                    data-testid="contact-badge"
                  >
                    Local-only form
                  </Badge>
                </div>

                <div className="mt-6 grid gap-4" data-testid="contact-form">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="grid gap-2">
                      <label className="text-sm font-semibold" htmlFor="name">
                        Name
                      </label>
                      <Input
                        id="name"
                        data-testid="contact-input-name"
                        value={form.name}
                        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                        placeholder="Your name"
                        className="h-12 rounded-2xl bg-background/60 border-2 border-border/70 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                      />
                    </div>
                    <div className="grid gap-2">
                      <label className="text-sm font-semibold" htmlFor="phone">
                        Phone
                      </label>
                      <Input
                        id="phone"
                        data-testid="contact-input-phone"
                        value={form.phone}
                        onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="Your phone number"
                        className="h-12 rounded-2xl bg-background/60 border-2 border-border/70 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                        inputMode="tel"
                      />
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <label className="text-sm font-semibold" htmlFor="message">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      data-testid="contact-input-message"
                      value={form.message}
                      onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                      placeholder="What would you like to order? Any delivery notes?"
                      className="min-h-[140px] rounded-2xl bg-background/60 border-2 border-border/70 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                    />
                    <div className="text-xs text-muted-foreground" data-testid="contact-hint">
                      Please include product names + quantity if you can.
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <Button
                      type="button"
                      data-testid="contact-submit"
                      disabled={!canSubmit || sending}
                      onClick={onSubmitContact}
                      className="
                        btn-sheen rounded-2xl px-6 py-6
                        bg-gradient-to-b from-primary to-primary/85
                        text-primary-foreground shadow-[var(--shadow-md)] shadow-primary/15
                        hover:-translate-y-0.5 hover:shadow-[var(--shadow-lg)] hover:shadow-primary/20
                        active:translate-y-0
                        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
                        transition-all duration-300 ease-out
                      "
                    >
                      {sending ? "Sending..." : "Send Message"}
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      data-testid="contact-reset"
                      onClick={() => setForm({ name: "", phone: "", message: "" })}
                      className="
                        rounded-2xl px-6 py-6
                        border-border/70 bg-card/60 shadow-[var(--shadow-sm)]
                        hover:bg-card hover:-translate-y-0.5
                        transition-all duration-300 ease-out
                      "
                    >
                      Clear
                    </Button>
                  </div>
                </div>
              </Card>
            </Reveal>
          </div>
        </SiteContainer>
      </section>

      {/* FOOTER */}
      <footer className="border-t bg-card/40" data-testid="footer">
        <SiteContainer className="py-12">
          <div className="grid gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5" data-testid="footer-brand">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-[var(--shadow-sm)] ring-1 ring-white/20">
                  <Leaf className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-lg font-bold">
                    Nadim <span className="text-primary">Dairy Farm </span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Fresh dairy • Rural elegance
                  </div>
                </div>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground" data-testid="footer-desc">
                Crafted with calm routines, clean handling, and a freshness-first
                promise. Thank you for supporting local, honest dairy.
              </p>
            </div>

            <div className="md:col-span-7">
              <div className="grid gap-8 sm:grid-cols-3" data-testid="footer-links">
                <div>
                  <div className="text-sm font-bold">Quick links</div>
                  <div className="mt-3 grid gap-2 text-sm">
                    {[
                      { label: "About", href: "#about", id: "footer-link-about" },
                      { label: "Products", href: "#products", id: "footer-link-products" },
                      { label: "Our Farm", href: "#farm", id: "footer-link-farm" },
                      { label: "Why Us", href: "#why", id: "footer-link-why" },
                    ].map((l) => (
                      <AnchorLink
                        key={l.href}
                        href={l.href as `#${string}`}
                        offsetPx={84}
                        data-testid={l.id}
                        className="rounded-lg font-semibold text-foreground/80 hover:text-foreground hover:underline underline-offset-4 transition-colors"
                      >
                        {l.label}
                      </AnchorLink>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-sm font-bold">Support</div>
                  <div className="mt-3 grid gap-2 text-sm">
                    <AnchorLink
                      href="#contact"
                      offsetPx={84}
                      data-testid="footer-link-contact"
                      className="rounded-lg font-semibold text-foreground/80 hover:text-foreground hover:underline underline-offset-4 transition-colors"
                    >
                      Contact
                    </AnchorLink>
                    <button
                      type="button"
                      data-testid="footer-link-copy-phone"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText("+91 9289275622");
                          toast({ title: "Copied", description: "Phone number copied to clipboard." });
                        } catch {
                          toast({ title: "Copy failed", description: "Please copy manually: +91 9289275622" });
                        }
                      }}
                      className="text-left rounded-lg font-semibold text-foreground/80 hover:text-foreground hover:underline underline-offset-4 transition-colors"
                    >
                      Copy phone
                    </button>
                    <a
                      data-testid="footer-link-whatsapp"
                      href="https://wa.me/9289275622?text=Hello%20Nadim%20Farm%20House!%20I%20have%20a%20question%20about%20your%20products."
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg font-semibold text-foreground/80 hover:text-foreground hover:underline underline-offset-4 transition-colors"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>

                <div>
                  <div className="text-sm font-bold">Social</div>
                  <div className="mt-3 grid gap-2 text-sm" data-testid="footer-socials">
                    {[
                      { label: "Instagram", href: "https://www.instagram.com/nadimahamad8009?igsh=MXE4N2kyZnkxNjkzbg==", id: "footer-social-instagram" },
                      { label: "Facebook", href: "https://www.facebook.com/share/17yCtwV1iK/", id: "footer-social-facebook" },
                      { label: "YouTube", href: "#contact", id: "footer-social-youtube" },
                    ].map((s) => (
                      <AnchorLink
                        key={s.id}
                        href={s.href as `#${string}`}
                        offsetPx={84}
                        data-testid={s.id}
                        className="rounded-lg font-semibold text-foreground/80 hover:text-foreground hover:underline underline-offset-4 transition-colors"
                      >
                        {s.label}
                      </AnchorLink>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <div data-testid="footer-copyright">
              © {new Date().getFullYear()} Nadim Dairy Farm . All rights reserved.
            </div>
            <button
              type="button"
              data-testid="footer-back-to-top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-2 self-start rounded-full border bg-background/60 px-4 py-2 font-semibold text-foreground/80 shadow-[var(--shadow-2xs)] hover:bg-background hover:text-foreground hover:-translate-y-0.5 transition-all duration-300 ease-out sm:self-auto"
            >
              <span>Back to top</span>
              <span aria-hidden>↑</span>
            </button>
          </div>
        </SiteContainer>
      </footer>
    </div>
  );
}
