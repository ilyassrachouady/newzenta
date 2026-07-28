import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { navigation } from "@/data/navigation";
import { company, telUrl } from "@/config/company";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-industrial/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 lg:px-10">
          <Logo />
          <nav className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-mono relative text-[11px] text-light-steel transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={telUrl}
              aria-label={`Appeler ${company.phone}`}
              className="hidden h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-light-steel transition-colors hover:border-primary hover:text-primary md:inline-flex"
            >
              <Phone size={16} />
            </a>
            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-[12px] font-medium uppercase tracking-widest text-primary-foreground transition-transform hover:scale-[1.02] md:inline-flex"
            >
              Demander un devis
            </a>
            <button
              onClick={() => setOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-offwhite lg:hidden"
              aria-label="Ouvrir le menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-industrial"
          >
            <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
              <Logo />
              <button
                onClick={() => setOpen(false)}
                aria-label="Fermer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-offwhite"
              >
                <X size={20} />
              </button>
            </div>
            <nav className="flex flex-col px-6 py-10">
              {navigation.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.15 }}
                  className="border-b border-white/10 py-5 font-display text-3xl text-offwhite"
                >
                  <span className="text-mono mr-4 text-xs text-primary">0{i + 1}</span>
                  {item.label}
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-10 inline-flex items-center justify-center rounded-sm bg-primary px-6 py-4 text-sm font-medium uppercase tracking-widest text-primary-foreground"
              >
                Demander un devis
              </a>
              <a
                href={telUrl}
                className="mt-3 inline-flex items-center justify-center rounded-sm border border-white/15 px-6 py-4 text-sm text-offwhite"
              >
                <Phone size={16} className="mr-2" /> {company.phone}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
