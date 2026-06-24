import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal } from "@/components/site/Reveal";
import {
  ShoppingBag, MessageSquare, Settings, FileCheck, ShieldCheck,
  CalendarClock, Package, Headphones, Phone,
} from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Sales, AMC, Maintenance | ADIS" },
      { name: "description", content: "End-to-end printing services: sales, AMC, FSMA, preventive maintenance, and <30 minute on-site response across Rajasthan." },
      { property: "og:title", content: "Services | ADIS" },
      { property: "og:description", content: "Comprehensive support — from consultation to AMC and under 30-minute response." },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

const services = [
  { icon: ShoppingBag, t: "Sales & Distribution", d: "Authorised wholesale trader for Konica Minolta, HP, RISO and Godrej Interio products across Rajasthan." },
  { icon: MessageSquare, t: "Pre-Sales Consultation", d: "Our salesperson assesses your office needs and recommends the right machine. Demo available at our Jaipur showroom." },
  { icon: Settings, t: "Installation & Commissioning", d: "Professional installation at your site. Network integration and driver setup included." },
  { icon: FileCheck, t: "Annual Maintenance Contract (AMC)", d: "Comprehensive AMC plans covering labor, spares and consumables. Keeps your machines running at peak performance year-round." },
  { icon: ShieldCheck, t: "FSMA Coverage", d: "Full Service Maintenance Agreement — all-inclusive support for production printing systems." },
  { icon: CalendarClock, t: "Quarterly Preventive Maintenance", d: "Scheduled preventive maintenance every quarter by trained engineers to avoid breakdowns." },
  { icon: Package, t: "Consumables & Spares Supply", d: "Direct delivery of genuine toners, drums and spare parts to the engineer in the field or directly to your office." },
  { icon: Headphones, t: "Rapid On-Site Support", d: "Less than 30-minute response time. Each engineer is equipped with a mobile and two-wheeler for quick access within their territory." },
];

function Services() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-hero-gradient py-20 text-foreground">
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan">Services</span>
            <h1 className="mt-3 font-display text-5xl font-extrabold md:text-6xl">Complete Lifecycle Support</h1>
            <p className="mt-4 max-w-2xl text-lg text-foreground/75">
              From consultation and demo to AMC and rapid on-site service — one trusted partner for everything print.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <Reveal key={s.t} delay={(i % 2) * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group h-full rounded-2xl border border-border bg-card p-8 transition hover:border-electric/50 hover:shadow-[var(--shadow-glow)]"
                >
                  <div className="flex items-start gap-5">
                    <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-electric to-cyan text-white shadow-md transition group-hover:scale-110">
                      <s.icon size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-electric">Service {String(i + 1).padStart(2, "0")}</p>
                      <h3 className="mt-1 font-display text-xl font-bold text-foreground">{s.t}</h3>
                      <p className="mt-3 leading-relaxed text-muted-foreground">{s.d}</p>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-deep py-16 text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 text-center sm:px-6 md:flex-row md:justify-between md:text-left lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-extrabold md:text-4xl">Need service support?</h2>
            <p className="mt-2 text-white/75">Average response time <span className="font-bold text-electric">&lt;30 minutes</span>.</p>
          </div>
          <a
            href="tel:+919694090400"
            className="inline-flex items-center gap-3 rounded-xl px-6 py-4 font-semibold text-white backdrop-blur-md border border-white/10 transition-all duration-300 hover:scale-105"
style={{
  background: "linear-gradient(135deg, rgba(0,132,255,0.95), rgba(0,212,255,0.95))",
  boxShadow:
    "0 0 12px rgba(0,132,255,0.35), 0 0 24px rgba(0,212,255,0.25), 0 8px 24px rgba(0,132,255,0.30)"
}}
          >
            <Phone size={18} /> +91 96940 90400
          </a>
        </div>
      </section>
    </SiteLayout>
  );
}
