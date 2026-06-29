import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Facebook, Linkedin, Twitter, MessageCircle, Instagram } from "lucide-react";
import adisLogo from "@/assets/adis-logo.png";

export function Footer() {
  return (
    <footer className="border-t border-border bg-navy-deep text-foreground/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5 ring-1 ring-electric/30">
              <img src={adisLogo} alt="ADIS" className="h-full w-full object-contain" />
            </div>
            <span className="font-display text-xl font-extrabold text-foreground">
              ADIS<span className="text-orange">.</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Powering Businesses with World-Class Printing Solutions across Rajasthan since 2005.
          </p>
          <div className="mt-5 flex gap-3">
            {[
  {
  Icon: Phone,
  href: "tel:+919694090400",
  label: "Call",
  },            
  {
    Icon: MessageCircle,
    href: "https://wa.me/919694090400?text=Hi,%20I%20would%20like%20to%20know%20more%20about%20your%20services",
    label: "WhatsApp",
  },
  {
    Icon: Facebook,
    href: "https://www.facebook.com/profile.php?id=61591560207653/",
    label: "Facebook",
  },
  {
    Icon: Instagram,
    href: "https://instagram.com/adaisindia",
    label: "Instagram",
  },
  {
    Icon: Twitter,
    href: "https://x.com/AbhinavDigitalX",
    label: "Twitter",
  },
].map(({ Icon, href, label }) => (
  <a
    key={label}
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 transition hover:bg-electric"
    aria-label={label}
  >
    <Icon size={16} />
  </a>
))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { to: "/", l: "Home" },
              { to: "/about", l: "About" },
              { to: "/products", l: "Products" },
              { to: "/services", l: "Services" },
              { to: "/clientele", l: "Clientele" },
              { to: "/contact", l: "Contact" },
            ].map((x) => (
              <li key={x.to}>
                <Link to={x.to} className="transition hover:text-cyan">{x.l}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">Categories</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>Konica Minolta MFPs</li>
            <li>HP Printers & Plotters</li>
            <li>RISO Duplicators</li>
            <li>Production Systems</li>
            <li>Godrej Interio Furniture</li>
            <li>AMC & Service Support</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 flex-shrink-0 text-orange" /><span>113, Amar Vijay Complex, S.C. Road, Jaipur – 302001</span></li>
            <li className="flex gap-2"><Phone size={16} className="text-orange" /><a href="tel:+919694090400" className="hover:text-cyan">+91 96940 90400</a></li>
            <li className="flex gap-2"><Mail size={16} className="text-orange" /><a href="mailto:sales@adaisindia.com" className="hover:text-cyan">sales@adaisindia.com</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-foreground/60 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 Abhinav Digital And Interior Solutions Private Limited. All Rights Reserved.</p>
          <p>GST: 08AAJCA2408G1ZX · CIN: U30007RJ2011PTC034337</p>
        </div>
      </div>
    </footer>
  );
}
