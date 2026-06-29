import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import adisLogo from "@/assets/adis-logo.png";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/clientele", label: "Clientele" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-dark shadow-[var(--shadow-card)]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5 ring-1 ring-electric/30 shadow-[0_0_24px_-6px_oklch(0.62_0.20_250_/_0.6)]">
            <img src={adisLogo} alt="ADIS" className="h-full w-full object-contain" />
          </div>
          <div className="flex items-baseline gap-0.5">
            <span className="font-display text-xl font-extrabold tracking-tight text-foreground">
              ADIS
            </span>
            <span className="text-2xl leading-none text-orange">.</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) =>
  l.label === "Contact Us" ? (
    <a
      key={l.label}
      href="https://wa.me/919694090400?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services"
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition hover:text-cyan"
    >
      {l.label}
    </a>
  ) : (
    <Link
      key={l.to}
      to={l.to}
      className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition hover:text-cyan"
      activeProps={{ className: "text-cyan" }}
      activeOptions={{ exact: l.to === "/" }}
    >
      {l.label}
    </Link>
  )
)}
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
        </nav>

        <button
          onClick={() => setOpen(true)}
          className="rounded-md p-2 text-foreground md:hidden"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] md:hidden"
          >
            <div className="absolute inset-0 bg-navy-deep/80" onClick={() => setOpen(false)} />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="absolute right-0 top-0 flex h-full w-72 flex-col bg-card p-6 shadow-xl"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-display text-lg font-extrabold text-foreground">
                  ADIS<span className="text-orange">.</span>
                </span>
                <button onClick={() => setOpen(false)} aria-label="Close menu">
                  <X size={22} />
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {LINKS.map((l) =>
  l.label === "Contact Us" ? (
    <a
      key={l.label}
      href="https://wa.me/919694090400?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services"
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition hover:text-cyan"
    >
      {l.label}
    </a>
  ) : (
    <Link
      key={l.to}
      to={l.to}
      className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition hover:text-cyan"
      activeProps={{ className: "text-cyan" }}
      activeOptions={{ exact: l.to === "/" }}
    >
      {l.label}
    </Link>
  )
)}
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="mt-3 rounded-lg bg-electric px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  Get a Quote
                </Link>
              </nav>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
