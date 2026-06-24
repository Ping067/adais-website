import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal } from "@/components/site/Reveal";
import { Phone, Mail, MapPin, Send, Facebook, Linkedin, Twitter, User, Building2 } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact ADIS — Jaipur, Rajasthan" },
      { name: "description", content: "Get in touch with ADIS — Call +91 96940 90400 or email sales@adaisindia.com. 113, Amar Vijay Complex, S.C. Road, Jaipur." },
      { property: "og:title", content: "Contact ADIS" },
      { property: "og:description", content: "Reach our certified team for quotes, consultation and service support. We respond within 30 minutes." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-hero-gradient py-20 text-foreground">
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan">Contact Us</span>
            <h1 className="mt-3 font-display text-5xl font-extrabold md:text-6xl">Let's Talk</h1>
            <p className="mt-4 max-w-2xl text-lg text-foreground/75">
              Reach out for quotes, demos, AMC plans or service support — our team responds within <span className="font-bold text-electric">&lt;30 minutes</span>.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          <Reveal className="lg:col-span-2">
            <h2 className="font-display text-3xl font-extrabold text-foreground">Get in Touch</h2>
            <p className="mt-2 text-muted-foreground">We respond within <span className="font-semibold text-cyan">&lt;30 minutes</span>.</p>

            <div className="mt-8 space-y-4">
              <ContactItem icon={User} label="Contact Person" value="Mr. Rajkumar Shekhawat" />
              <ContactItem icon={Building2} label="Company" value="Abhinav Digital And Interior Solutions Pvt. Ltd." />
              <ContactItem icon={MapPin} label="Address" value="113, Amar Vijay Complex, Behind Hotel Mansingh, S.C. Road, Jaipur – 302001, Rajasthan, India" />
              <ContactItem icon={Phone} label="Phone" value="+91 96940 90400" href="tel:+919694090400" />
              <ContactItem icon={Mail} label="Email" value="sales@adaisindia.com" href="mailto:sales@adaisindia.com" />
            </div>

            <div className="mt-8 rounded-xl border border-border bg-surface px-5 py-4 text-sm">
              <p className="font-semibold text-foreground">GST: 08AAJCA2408G1ZX</p>
              <p className="text-muted-foreground">CIN: U30007RJ2011PTC034337</p>
            </div>

            <div className="mt-6 flex gap-3">
              {[Facebook, Linkedin, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white transition hover:bg-electric" aria-label="social">
                  <Icon size={16} />
                </a>
              ))}
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)]">
              <iframe
                title="ADIS Location"
                src="https://www.google.com/maps?q=26.91969,75.80052&z=16&output=embed"
                width="100%"
                height="280"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0"
              />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={0.1}>
            <form
              onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
              className="rounded-3xl border border-electric/20 bg-card p-8 shadow-[var(--shadow-elevated)] md:p-10"
            >
              <h3 className="font-display text-2xl font-bold text-foreground">Send an Enquiry</h3>
              <p className="mt-1 text-sm text-muted-foreground">All fields are confidential.</p>

              {submitted ? (
                <div className="mt-8 rounded-2xl border border-orange/30 bg-electric/5 p-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-electric text-white">
                    <Send size={22} />
                  </div>
                  <h4 className="mt-4 font-display text-xl font-bold text-foreground">Thank you!</h4>
                  <p className="mt-1 text-sm text-muted-foreground">Your enquiry has been received. Our team will respond within 30 minutes.</p>
                </div>
              ) : (
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div>
                    <Label>Salutation</Label>
                    <select className={fieldCls}>
                      <option>Mr</option><option>Ms</option><option>Mrs</option><option>Dr</option>
                    </select>
                  </div>
                  <Field label="Full Name" required />
                  <Field label="Company Name" required className="md:col-span-2" />
                  <Field label="Email" type="email" required />
                  <Field label="Phone" type="tel" required />
                  <div className="md:col-span-2">
                    <Label>Product / Service Interest</Label>
                    <select className={fieldCls}>
                      <option>Konica Minolta Multifunction Printer</option>
                      <option>HP DesignJet Plotter</option>
                      <option>RISO Digital Duplicator</option>
                      <option>Production Printing System</option>
                      <option>Godrej Interio Office Furniture</option>
                      <option>AMC / FSMA Contract</option>
                      <option>Consumables & Spares</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <Label>Message</Label>
                    <textarea rows={4} className={fieldCls} placeholder="Share your requirement..." />
                  </div>
                  <button
                    type="submit"
                    className="md:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-white backdrop-blur-md border border-white/10 transition-all duration-300 hover:scale-105"
style={{
  background: "linear-gradient(135deg, rgba(0,132,255,0.95), rgba(0,212,255,0.95))",
  boxShadow:
    "0 0 12px rgba(0,132,255,0.35), 0 0 24px rgba(0,212,255,0.25), 0 8px 24px rgba(0,132,255,0.30)"
}}
                  >
                    Submit Enquiry <Send size={16} />
                  </button>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}

const fieldCls =
  "mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-electric focus:ring-2 focus:ring-electric/30";

function Label({ children }: { children: React.ReactNode }) {
  return <label className="text-xs font-semibold text-foreground/80">{children}</label>;
}

function Field({ label, className = "", ...props }: { label: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <Label>{label}</Label>
      <input {...props} className={fieldCls} />
    </div>
  );
}

function ContactItem({ icon: Icon, label, value, href }: { icon: typeof Phone; label: string; value: string; href?: string }) {
  const body = (
    <>
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-electric/15 text-cyan ring-1 ring-electric/30">
        <Icon size={18} />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="text-sm font-medium text-foreground">{value}</p>
      </div>
    </>
  );
  return href ? (
    <a href={href} className="flex gap-4 rounded-xl p-2 transition hover:bg-surface">{body}</a>
  ) : (
    <div className="flex gap-4 p-2">{body}</div>
  );
}
