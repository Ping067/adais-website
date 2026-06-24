import { useEffect, useState } from "react";
import { X, Send } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

type Props = {
  open: boolean;
  onClose: () => void;
  productName?: string;
};

export function QuoteModal({ open, onClose, productName }: Props) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-navy-deep/70 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full max-w-lg rounded-2xl bg-card p-8 shadow-[var(--shadow-elevated)]"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:bg-muted"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-electric/10 text-electric">
                  <Send size={28} />
                </div>
                <h3 className="text-xl font-bold text-foreground">Request Received</h3>
                <p className="mt-2 text-muted-foreground">Our team will reach out within 30 minutes.</p>
              </div>
            ) : (
              <>
                <h3 className="font-display text-2xl font-bold text-foreground">Request a Quote</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Get personalised pricing from our certified team.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <Input label="Full Name" name="name" required />
                  <Input label="Company Name" name="company" required />
                  <div className="grid grid-cols-2 gap-3">
                    <Input label="Phone" name="phone" type="tel" required />
                    <Input label="Email" name="email" type="email" required />
                  </div>
                  <Input
                    label="Product Interest"
                    name="product"
                    defaultValue={productName ?? ""}
                  />
                  <div>
                    <label className="text-xs font-medium text-foreground">Message</label>
                    <textarea
                      rows={3}
                      className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-electric focus:ring-2 focus:ring-electric/20"
                      placeholder="Tell us about your requirement..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-electric px-5 py-3 font-semibold text-white shadow-[var(--shadow-glow)] transition hover:bg-orange-hover"
                  >
                    Submit Request <Send size={16} />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Input({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs font-medium text-foreground">{label}</label>
      <input
        {...props}
        className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-electric focus:ring-2 focus:ring-electric/20"
      />
    </div>
  );
}
