import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight, BadgeCheck, MapPin, Wrench, Clock, GraduationCap, Package,
  Star, Quote, Zap, ShieldCheck,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal, Counter } from "@/components/site/Reveal";
import { useEffect, useState } from "react";

import adislogo from "@/assets/adis-logo.png"
import konicalogo from "@/assets/konica-logo.png";
import hplogo from "@/assets/hp-logo.png";
import risologo from "@/assets/riso-logo.jpg";
import godrejlogo from "@/assets/godrej-logo.jpg";
import konicalogobg from "@/assets/konica-logo-bg.png";
import hplogobg from "@/assets/hp-logo-bg.png";
import risologobg from "@/assets/riso-logo-bg.png";
import godrejlogobg from "@/assets/godrej-logo-bg.png";
import imgKmMfpClr from "@/assets/C751i.png";
import imgHpMfp from "@/assets/product-hp-mfp.jpg";
import imgRiso from "@/assets/product-riso.jpg";
import imgHpPlotter from "@/assets/product-hp-plotter.jpg";
import imgKmColor from "@/assets/950i.png";
import imgKmBw from "@/assets/C5021i.png";
import imgCopier from "@/assets/C7100E.png";
import imgGodrej from "@/assets/product-godrej.jpg";
import T650 from "@/assets/T650.png"

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ADIS — Premium Office Printing & Interior Solutions in Rajasthan" },
      { name: "description", content: "Authorised Wholesale Trader & Distributor of Konica Minolta, HP, RISO & Godrej Interio. Serving Rajasthan since 2005." },
      { property: "og:title", content: "ADIS — Premium Office Printing Solutions" },
      { property: "og:description", content: "Authorised distributor for Konica Minolta, HP, RISO, Godrej Interio. Under 30-minute service response across Rajasthan." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const features = [
  { icon: BadgeCheck, title: "Authorised Distributor", desc: "Official partner for Konica Minolta, HP, RISO & Godrej Interio." },
  { icon: MapPin, title: "Pan-Rajasthan Coverage", desc: "Statewide presence with rapid on-site deployment teams." },
  { icon: Wrench, title: "AMC & Service Support", desc: "Comprehensive maintenance contracts that keep you running." },
  { icon: Zap, title: "<30 Min Response", desc: "Industry-leading turnaround on every service call." },
  { icon: GraduationCap, title: "Certified Engineers", desc: "Degree & diploma electronics engineers, factory-trained." },
  { icon: Package, title: "Genuine Consumables", desc: "OEM toners, drums and spares delivered direct." },
];

const productCategories = [
  { name: "Konica Minolta Colour MFD", desc: "Advanced A3 colour multifunction devices delivering exceptional print quality, productivity and workflow efficiency.", img: imgKmMfpClr, tag: "Konica Minolta", logo: konicalogobg },
  { name: "Konica Minolta Monochrome MFD", desc: "High-performance monochrome multifunction systems designed for reliable, cost-effective document management.", img: imgKmColor, tag: "Konica Minolta", logo: konicalogobg },
  { name: "Konica Minolta Enterprise A4 Devices", desc: "Compact A4 printers and multifunction devices built for demanding workgroups and enterprise environments.", img: imgKmBw, tag: "Konica Minolta", logo: konicalogobg },
  { name: "Konica Minolta Production Printers", desc: "Professional digital production presses engineered for commercial printing, CRDs and high-volume output.", img: imgCopier, tag: "Konica Minolta", logo: konicalogobg  },
  { name: "HP Multifunction Printers", desc: "Enterprise-grade LaserJet MFP fleet solutions.", img: imgHpMfp, tag: "HP", logo: hplogobg },
  { name: "HP DesignJet Plotters", desc: "Wide-format CAD & architectural plotting.", img: T650, tag: "HP", logo: hplogobg }, 
  { name: "RISO Digital Duplicators", desc: "Ultra-fast, low-cost-per-page bulk printing.", img: imgRiso, tag: "RISO", logo: risologobg },
  { name: "Godrej Interio Office Furniture", desc: "Premium workstations, chairs & storage.", img: imgGodrej, tag: "Godrej Interio", logo: godrejlogobg },
];

const brandLogos = [
  
  { name: "Konica Minolta", url: konicalogo },
  { name: "HP", url: hplogo },
  { name: "Riso", url: risologo },
  { name: "Godrej Interio", url: godrejlogo },
];

const testimonials = [
  { q: "ADIS deployed our entire department's MFP fleet within a week. Response times have been consistently under 30 minutes.", n: "IT Head", c: "Rajasthan High Court" },
  { q: "Reliable, professional and deeply knowledgeable. Our AMC has paid for itself many times over.", n: "Procurement Manager", c: "Bajaj Allianz" },
  { q: "From production printers to office furniture, ADIS is our single trusted partner across Rajasthan.", n: "Operations Director", c: "JVL Agrofoods" },
];

function Home() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero-gradient text-white">
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute -right-20 top-20 h-72 w-72 rounded-full bg-electric/30 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-cyan/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-electric" />
              Authorised Distributor since 2005
            </div>
            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              Powering Your Workplace with{" "}
              <span className="text-gradient">Premium <br /> Office <br /> </span> Solutions
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/75">
              Authorised Wholesale Trader & Distributor of Konica Minolta, HP, RISO & Godrej Interio — Serving Rajasthan since 2005.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-white backdrop-blur-md border border-white/10 transition-all duration-300 hover:scale-105"
style={{
  background: "linear-gradient(135deg, rgba(0,132,255,0.95), rgba(0,212,255,0.95))",
  boxShadow:
    "0 0 12px rgba(0,132,255,0.35), 0 0 24px rgba(0,212,255,0.25), 0 8px 24px rgba(0,132,255,0.30)"
}}
              >
                Explore Products
                <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </Link>
              <Link
  to="/contact"
  className="ml-3 inline-flex items-center gap-1 rounded-xl px-4 py-2 text-sm font-semibold text-white backdrop-blur-md border border-white/10 transition-all hover:scale-105"
  style={{
    background:
      "linear-gradient(135deg, rgba(0,132,255,0.95), rgba(0,212,255,0.95))",
    boxShadow: "0 4px 20px rgba(0,132,255,0.35)"
  }}
>
  Get a Quote
</Link>
            </div>
          </motion.div>

          {/* FLOATING BRAND LOGOS */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 -m-10 rounded-full bg-gradient-to-br from-electric/40 to-cyan/30 blur-3xl" />
              <motion.div
                animate={{ y: [0, -16, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl"
              >
                <div className="grid grid-cols-2 gap-5">
                  {brandLogos.map((b, i) => (
                    <motion.div
                      key={b.name}
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 4 + i * 0.6, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
                      whileHover={{ scale: 1.08, rotate: [-1, 1, 0] }}
                      className="flex h-36 w-36 items-center justify-center rounded-2xl bg-white p-5 shadow-2xl ring-1 ring-white/40"
                    >
                      <img src={b.url} alt={b.name} className="max-h-full max-w-full object-contain" loading="eager" />
                    </motion.div>
                  ))}
                </div>
                <p className="mt-5 text-center text-xs font-semibold uppercase tracking-widest text-white/80">
                  Authorised Brand Partners
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-background py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {[
            { v: 20, suffix: "+", l: "Years Experience" },
            { v: 5000, suffix: "+", l: "Happy Clients" },
            { v: 8, suffix: "+", l: "Product Categories" },
            { v: 30, prefix: "<", suffix: " Min", l: "Service Response" },
          ].map((s, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div className="group relative rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition hover:border-electric/40 hover:shadow-[var(--shadow-glow)]">
                <div className="font-display text-4xl font-extrabold text-foreground md:text-5xl">
                  {s.prefix ?? ""}<Counter to={s.v} suffix={s.suffix} />
                </div>
                <p className="mt-1 text-sm font-medium text-muted-foreground">{s.l}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-electric">Why Choose Us</span>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-foreground md:text-5xl">
              Why Businesses Trust ADIS
            </h2>
            <p className="mt-4 text-muted-foreground">
              Two decades of trusted partnerships with India's most demanding institutions.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.05}>
                <div className="group h-full rounded-2xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-2 hover:border-electric/30 hover:shadow-[var(--shadow-glow)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-electric to-cyan text-white shadow-md transition group-hover:scale-110">
                    <f.icon size={22} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-foreground">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT RANGE — BIG & INTERACTIVE */}
      <section className="relative overflow-hidden bg-background py-24">
        <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-electric/5 blur-3xl" />
        <div className="absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-electric/5 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-widest text-electric">Our Range</span>
              <h2 className="mt-3 font-display text-4xl font-extrabold text-foreground md:text-5xl lg:text-6xl">
                A Complete Product Portfolio
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                From production presses to executive workstations — eight specialised categories, one trusted partner.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {productCategories.map((p, i) => (
              <Reveal key={p.name} delay={(i % 4) * 0.08}>
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 280, damping: 20 }}
                  className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-card)] transition hover:border-electric/40 hover:shadow-[var(--shadow-elevated)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-surface to-muted">
                    <motion.img
                      src={p.img}
                      alt={p.name}
                      loading="lazy"
                      width={800}
                      height={600}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                    <span
  className="absolute left-2 top-2 rounded-full px-2 py-2 text-[10px] font-bold uppercase tracking-wider shadow-lg"
  style={{
    background: "linear-gradient(135deg, rgba(255,255,255,0.95), rgba(220,225,255,0.85))",
    backdropFilter: "blur(12px)",
    color: "#1A1F50",
    border: "1px solid rgba(26,31,80,0.2)"
  }}
>
  <img
  src={p.logo}
  alt={p.tag}
  className="h-6 max-w-none object-contain"
/>
</span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-bold leading-tight text-foreground">
                      {p.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                    <Link
                      to="/products"
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-electric transition group-hover:gap-2"
                    >
                      View Details <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-lg bg-navy-deep px-7 py-3.5 font-semibold text-white shadow-[var(--shadow-glow)] transition hover:bg-electric"
            >
              Browse the Full Catalog <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* BRANDS MARQUEE */}
      <section className="overflow-hidden bg-navy-deep py-14">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-electric">Trusted Brands We Represent</p>
        </div>
        <div className="mt-8 relative overflow-hidden">
          <div className="flex w-max animate-marquee gap-6">
            {[...brandLogos, ...brandLogos, ...brandLogos].map((b, i) => (
              <div
                key={i}
                className="flex h-24 min-w-[220px] items-center justify-center rounded-xl border border-white/15 bg-white px-8 shadow-lg"
              >
                <img src={b.url} alt={b.name} className="max-h-12 max-w-[160px] object-contain" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-electric">Services</span>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-foreground">End-to-End Support</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: Wrench, t: "Pre-Sales Consultation & Demo", d: "Our salesperson assesses your needs and recommends the right machine." },
              { icon: ShieldCheck, t: "Post-Sales Support & AMC", d: "Comprehensive maintenance contracts covering labor, spares and consumables." },
              { icon: Clock, t: "Quarterly Preventive Maintenance", d: "Scheduled visits to ensure peak performance year-round." },
            ].map((s, i) => (
              <Reveal key={s.t} delay={i * 0.1}>
                <div className="h-full rounded-2xl bg-card p-8 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]">
                  <s.icon className="text-electric" size={28} />
                  <h3 className="mt-5 font-display text-xl font-bold text-foreground">{s.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
                  <Link to="/services" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-electric">
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST BANNER */}
      <section className="relative overflow-hidden bg-navy-deep py-20 text-white">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-4xl font-extrabold md:text-5xl">
              Trusted by Government Bodies, PSUs & Leading Enterprises
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-white/70">
              From Rajasthan High Court and RRVPNL to Bajaj Allianz and Tata Indicom — ADIS delivers reliability at scale.
            </p>
            <Link
              to="/clientele"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-white backdrop-blur-md border border-white/10 transition-all duration-300 hover:scale-105"
style={{
  background: "linear-gradient(135deg, rgba(0,132,255,0.95), rgba(0,212,255,0.95))",
  boxShadow:
    "0 0 12px rgba(0,132,255,0.35), 0 0 24px rgba(0,212,255,0.25), 0 8px 24px rgba(0,132,255,0.30)"
}}
            >
              View Our Clientele <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <TestimonialSlider />

      {/* CTA */}
      <section className="bg-hero-gradient py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-4xl font-extrabold md:text-5xl">
              Ready to Upgrade Your Office Printing Setup?
            </h2>
            <p className="mt-4 text-white/80">
              Get personalised recommendations from our certified experts.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-white backdrop-blur-md border border-white/10 transition-all duration-300 hover:scale-105"
style={{
  background: "linear-gradient(135deg, rgba(0,132,255,0.95), rgba(0,212,255,0.95))",
  boxShadow:
    "0 0 12px rgba(0,132,255,0.35), 0 0 24px rgba(0,212,255,0.25), 0 8px 24px rgba(0,132,255,0.30)"
}}
            >
              Request a Free Quote <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}

function TestimonialSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, [paused]);
  return (
    <section className="bg-background py-20" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-electric">Testimonials</span>
          <h2 className="mt-3 font-display text-4xl font-extrabold text-foreground">What Our Clients Say</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              animate={{ scale: active === i ? 1.03 : 1, opacity: active === i ? 1 : 0.75 }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-border bg-card p-7 shadow-[var(--shadow-card)]"
            >
              <Quote className="text-orange" size={28} />
              <div className="mt-4 flex gap-0.5">
                {[...Array(5)].map((_, j) => (<Star key={j} size={14} className="fill-orange text-orange" />))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground">"{t.q}"</p>
              <div className="mt-5 border-t border-border pt-4">
                <p className="font-semibold text-foreground">{t.n}</p>
                <p className="text-xs text-muted-foreground">{t.c}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
