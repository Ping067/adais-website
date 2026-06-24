import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal } from "@/components/site/Reveal";
import { CLIENTS, type Client } from "@/data/clients";
import { Building2, Briefcase, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/clientele")({
  head: () => ({
    meta: [
      { title: "Clientele — Trusted by Government & Enterprises | ADIS" },
      { name: "description", content: "From Rajasthan High Court and RRVPNL to Bajaj Allianz and Tata Indicom — ADIS serves India's most demanding institutions." },
      { property: "og:title", content: "Our Clientele | ADIS" },
      { property: "og:description", content: "Trusted by government bodies, PSUs, financial institutions and corporate enterprises." },
    ],
    links: [{ rel: "canonical", href: "/clientele" }],
  }),
  component: Clientele,
});

const sectorMeta: Record<Client["sector"], { label: string; cls: string; icon: typeof Building2 }> = {
  government: { label: "Government / PSU", cls: "bg-electric/10 text-electric border-electric/30", icon: Building2 },
  corporate: { label: "Corporate", cls: "bg-orange/10 text-orange border-orange/30", icon: Briefcase },
  education: { label: "Education / Trust", cls: "bg-cyan/15 text-cyan border-cyan/40", icon: GraduationCap },
};

function Clientele() {
  return (
    <SiteLayout>
      <section className="bg-hero-gradient py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-widest text-electric">Clientele</span>
            <h1 className="mt-3 font-display text-5xl font-extrabold md:text-6xl">Our Valued Clients</h1>
            <p className="mt-4 max-w-3xl text-lg text-white/75">
              Trusted by government bodies, PSUs, financial institutions and corporate enterprises across India.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap gap-3">
            {Object.entries(sectorMeta).map(([k, v]) => (
              <div key={k} className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold ${v.cls}`}>
                <v.icon size={14} /> {v.label}
              </div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {CLIENTS.map((c, i) => {
              const meta = sectorMeta[c.sector];
              return (
                <motion.div
                  key={c.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: (i % 8) * 0.04 }}
                  whileHover={{ y: -4 }}
                  className={`group rounded-2xl border bg-card p-5 shadow-[var(--shadow-card)] transition ${meta.cls.replace(/bg-\S+/, "")}`}
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${meta.cls}`}>
                    <meta.icon size={18} />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold leading-snug text-foreground">{c.name}</h3>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">{meta.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-navy-deep py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold md:text-4xl">Join Our Trusted Partner Network</h2>
            <p className="mt-3 text-white/75">Speak with our team about your enterprise printing requirements.</p>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
