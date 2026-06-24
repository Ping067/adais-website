import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal } from "@/components/site/Reveal";
import { QuoteModal } from "@/components/site/QuoteModal";
import { BRANDS, PRODUCTS } from "@/data/products";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — Konica Minolta, HP & RISO | ADIS" },
      { name: "description", content: "Browse our full catalog of multifunction printers, plotters, production printers and digital duplicators from Konica Minolta, HP and RISO." },
      { property: "og:title", content: "Products | ADIS" },
      { property: "og:description", content: "Premium office printing equipment from Konica Minolta, HP and RISO." },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: Products,
});

function inr(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

function Products() {
  const [brand, setBrand] = useState<(typeof BRANDS)[number]>("Konica Minolta");
  const [q, setQ] = useState("");
  const [quoteFor, setQuoteFor] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const okBrand = p.brand === brand;
      const okQ = !q || (p.name + " " + p.category).toLowerCase().includes(q.toLowerCase());
      return okBrand && okQ;
    });
  }, [brand, q]);

  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-hero-gradient py-20 text-foreground">
        <div className="absolute inset-0 bg-grid-pattern opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan">Products</span>
            <h1 className="mt-3 font-display text-5xl font-extrabold md:text-6xl">Enterprise Printing Catalog</h1>
            <p className="mt-4 max-w-2xl text-lg text-foreground/75">
              Authorised distribution of {PRODUCTS.length}+ models from Konica Minolta, HP & RISO.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sticky top-16 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <LayoutGroup>
              <div className="flex flex-wrap gap-1">
                {BRANDS.map((b) => (
                  <button
                    key={b}
                    onClick={() => setBrand(b)}
                    className={`relative rounded-lg px-4 py-2 text-sm font-semibold transition ${
                      brand === b ? "text-white" : "text-foreground/80 hover:text-cyan"
                    }`}
                  >
                    {brand === b && (
                      <motion.span
                        layoutId="brand-pill"
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-electric to-cyan shadow-[var(--shadow-glow)]"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                    <span className="relative">{b}</span>
                  </button>
                ))}
              </div>
            </LayoutGroup>

            <div className="relative w-full md:w-72">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-lg border border-border bg-card py-2 pl-10 pr-3 text-sm text-foreground outline-none focus:border-electric focus:ring-2 focus:ring-electric/30"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-6 text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filtered.length}</span> products
          </p>
          <LayoutGroup>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtered.map((p) => (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.25 }}
                    whileHover={{ y: -6 }}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] transition hover:border-electric/50 hover:shadow-[var(--shadow-elevated)]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-navy via-navy-deep to-background">
                      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
                      <img
                        src={p.image}
                        alt={p.name}
                        loading="lazy"
                        className="relative h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                      <span
  className="absolute right-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md backdrop-blur"
  style={{
    background:
      "linear-gradient(135deg, rgba(0,132,255,0.95), rgba(0,212,255,0.95))",
    boxShadow: "0 4px 20px rgba(0,132,255,0.35)"
  }}
>
  {p.brand}
</span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-semibold uppercase tracking-wider text-cyan">{p.category}</p>
                      <h3 className="mt-2 font-display text-lg font-bold leading-snug text-foreground">{p.name}</h3>
                      <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                        {p.specs.map((s) => (
                          <li key={s} className="flex items-start gap-2">
                            <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-electric" />
                            {s}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 flex items-end justify-between border-t border-border pt-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Starting from</p>
                          <p className="font-display text-xl font-extrabold text-foreground">{inr(p.price)}</p>
                        </div>
                        <button
  onClick={() => setQuoteFor(p.name)}
  className="inline-flex items-center gap-1 rounded-xl px-4 py-2 text-sm font-semibold text-white backdrop-blur-md border border-white/10 transition-all hover:scale-105"
  style={{
    background:
      "linear-gradient(135deg, rgba(0,102,255,0.85), rgba(0,204,255,0.85))",
    boxShadow: "0 8px 25px rgba(0,102,255,0.35)"
  }}
>
  Get Best Quote <ArrowRight size={14} />
</button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </LayoutGroup>

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-border bg-card p-12 text-center">
              <p className="text-muted-foreground">No products match your search.</p>
            </div>
          )}
        </div>
      </section>

      <QuoteModal open={!!quoteFor} onClose={() => setQuoteFor(null)} productName={quoteFor ?? ""} />
    </SiteLayout>
  );
}
