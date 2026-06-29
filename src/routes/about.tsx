import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal, Counter } from "@/components/site/Reveal";
import { Target, Eye, Users, Zap, Wrench, Calendar, ShieldCheck, Truck } from "lucide-react";
import teamGreen from "@/assets/team-green.png";
import teamRed from "@/assets/team-red.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About ADIS — Our Story Since 2005" },
      { name: "description", content: "Founded in 2005 by Lokendra Singh Shekhawat, ADIS is a trusted distributor of premium printing solutions across Rajasthan." },
      { property: "og:title", content: "About ADIS" },
      { property: "og:description", content: "Two decades of trust in office printing and imaging solutions." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const teamPoints = [
  { icon: Users, t: "Expert Engineering Team", d: "Degree & diploma Electronics Engineers serving across Rajasthan." },
  { icon: Zap, t: "Rapid Deployment", d: "Every engineer equipped with mobile and two-wheeler for territory coverage." },
  { icon: Wrench, t: "<30 Min Response", d: "Industry-leading service response time across the state." },
  { icon: Truck, t: "Dedicated Delivery", d: "In-house delivery team for consumables and spare parts." },
  { icon: Calendar, t: "Preventive Maintenance", d: "Quarterly proactive servicing to prevent breakdowns." },
  { icon: ShieldCheck, t: "AMC & FSMA Coverage", d: "Warranty, AMC and Full Service Maintenance Agreement options." },
];

function About() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-hero-gradient py-20 text-foreground">
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan">About Us</span>
            <h1 className="mt-3 font-display text-5xl font-extrabold md:text-6xl">Two Decades of Trust</h1>
            <p className="mt-4 max-w-2xl text-lg text-foreground/75">
              Building Rajasthan's most reliable printing and imaging partnerships since 2005.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                className="relative overflow-hidden rounded-3xl border border-electric/30 shadow-[var(--shadow-elevated)] ring-1 ring-cyan/20"
              >
                <img
                  src={teamGreen}
                  alt="ADIS team at exhibition booth — Powering Growth"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                  <p className="font-display text-7xl font-extrabold leading-none opacity-60">2005</p>
                  <p className="mt-2 font-display text-3xl font-bold">Founded in Jaipur</p>
                  <p className="mt-1 text-white/85">By Mr. Lokendra Singh Shekhawat</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="absolute -bottom-6 -right-6 hidden cursor-pointer rounded-2xl border border-electric/40 bg-card p-5 shadow-[var(--shadow-glow)] sm:block"
              >
                <p className="font-display text-3xl font-extrabold text-cyan">
                  <Counter to={35} suffix="+" />
                </p>
                <p className="text-sm text-muted-foreground">Skilled professionals</p>
                <span className="mt-2 block h-0.5 w-full overflow-hidden rounded">
                  <span className="block h-full w-full animate-shimmer" />
                </span>
              </motion.div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan">Our Story</span>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-foreground">From Vision to Trusted Partner</h2>
            <p className="mt-5 leading-relaxed text-foreground/80">
              Founded in 2005 by Mr. Lokendra Singh Shekhawat (B.E. Electronics & Telecom, UIT Bhopal), ADIS Pvt. Ltd. has been a trusted name in Jaipur's printing and imaging solutions landscape for over two decades.
            </p>
            <p className="mt-4 leading-relaxed text-foreground/80">
              As an authorised wholesale trader and distributor, we bring world-class technology from Konica Minolta, HP, RISO and Godrej Interio to businesses across Rajasthan — from government bodies and PSUs to leading private enterprises.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
              {[
                { v: "₹5–25 Cr", l: "Annual Turnover" },
                { v: "5000+", l: "Clients Served" },
                { v: "21+", l: "Years Strong" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="font-display text-2xl font-extrabold text-cyan">{s.v}</p>
                  <p className="text-xs text-muted-foreground">{s.l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="h-full rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-card)] transition hover:border-orange/40 hover:shadow-[var(--shadow-elevated)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-electric/15 text-electric">
                <Target size={24} />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-foreground">Our Mission</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                To empower businesses across Rajasthan with world-class printing technology, backed by rapid, reliable and certified service — delivering measurable productivity gains to every customer we serve.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-card)] transition hover:border-electric/40 hover:shadow-[var(--shadow-elevated)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-electric/15 text-electric">
                <Eye size={24} />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-foreground">Our Vision</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                To become the most trusted name in printing and imaging solutions across India — recognised for technical excellence, response speed and unwavering customer commitment.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MEET THE TEAM (red team photo) */}
      <section className="relative overflow-hidden bg-background py-20">
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-electric/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan">Meet The Team</span>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-foreground">One Family. One Mission.</h2>
            <p className="mt-5 leading-relaxed text-foreground/80">
              Behind every fast response and flawless install is a tight-knit team of certified engineers, salespeople and support staff — proudly representing ADIS at every Konica Minolta and HP partner event across India.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { v: 35, s: "+", l: "Team Members" },
                { v: 8, s: "", l: "Brand Partners" },
                { v: 20, s: "+", l: "Years Together" },
              ].map((x) => (
                <div key={x.l} className="rounded-xl border border-border bg-card p-4 text-center">
                  <p className="font-display text-2xl font-extrabold text-cyan"><Counter to={x.v} suffix={x.s} /></p>
                  <p className="mt-1 text-xs text-muted-foreground">{x.l}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <motion.div
              whileHover={{ rotate: -1, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="overflow-hidden rounded-3xl border border-orange/30 shadow-[var(--shadow-elevated)] ring-1 ring-orange/20"
            >
              <img
                src={teamRed}
                alt="ADIS team at Konica Minolta & HP partner booth"
                className="aspect-[4/3] w-full object-cover"
              />
            </motion.div>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan">Team & Infrastructure</span>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-foreground">Built for Reliability</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {teamPoints.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.05}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="flex h-full gap-4 rounded-2xl border border-border bg-card p-6 transition hover:border-electric/40 hover:shadow-[var(--shadow-glow)]"
                >
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-electric to-cyan text-white">
                    <p.icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-foreground">{p.t}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{p.d}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan">Company Details</span>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-foreground">At a Glance</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
              {[
                ["Nature of Business", "Wholesale Trader / Distributor"],
                ["Founded", "2005 (GST Registered: 01-07-2017)"],
                ["Number of Employees", "35+"],
                ["Annual Turnover", "₹5 – 25 Cr"],
                ["GST Number", "08AAJCA2408G1ZX"],
                ["CIN Number", "U30007RJ2011PTC034337"],
                ["Legal Status", "Private Limited Company"],
              ].map(([k, v], i) => (
                <div
                  key={k}
                  className={`grid grid-cols-1 gap-1 px-6 py-4 sm:grid-cols-[260px_1fr] sm:gap-6 ${
                    i % 2 ? "bg-surface/60" : ""
                  }`}
                >
                  <p className="text-sm font-semibold text-muted-foreground">{k}</p>
                  <p className="font-medium text-foreground">{v}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
