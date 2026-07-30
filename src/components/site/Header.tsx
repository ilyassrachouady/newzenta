import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Menu, Phone, X } from "lucide-react";
import { company, mailUrl, telUrl } from "@/config/company";
import { navigation } from "@/data/navigation";
import { Logo } from "./Logo";
import { useMobileUi } from "./mobile-ui";

export function Header() {
  const { menuOpen: open, setMenuOpen, toggleMenu } = useMobileUi();
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setMenuOpen]);

  useEffect(() => {
    if (!open || !panelRef.current) return;
    const focusable = panelRef.current.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled])",
    );
    focusable[0]?.focus();

    const onTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onTab);
    return () => window.removeEventListener("keydown", onTab);
  }, [open]);

  const closeMenu = () => {
    setMenuOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  };

  return (
    <header className="sticky top-0 z-50 pt-[env(safe-area-inset-top)]">
      <div className="hidden border-b border-line bg-navy text-white md:block">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-5 py-2 text-sm lg:px-10">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-white/80">
            <a href={telUrl} className="inline-flex items-center gap-2 transition-colors hover:text-white">
              <Phone size={14} aria-hidden />
              {company.phone}
            </a>
            <a href={mailUrl} className="transition-colors hover:text-white">
              {company.email}
            </a>
          </div>
          <span className="text-eyebrow text-[10px] text-white/45">
            Construction métallique · Maroc
          </span>
        </div>
      </div>

      <div
        className={`border-b border-line bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_8px_24px_rgba(16,44,68,0.08)]" : ""
        }`}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5 lg:px-10">
          <Logo compact />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3.5 py-2.5 text-base font-medium text-navy/85 transition-colors hover:bg-soft-blue hover:text-steel-blue"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={telUrl}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-navy transition-colors hover:border-steel-blue hover:text-steel-blue md:hidden"
              aria-label={`Appeler ${company.phone}`}
            >
              <Phone size={18} />
            </a>
            <a
              href="#contact"
              className="hidden min-h-11 items-center rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-deep sm:inline-flex"
            >
              Demander un devis
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-navy lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              onClick={toggleMenu}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Fermer le menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[55] bg-navy/35 lg:hidden"
              onClick={closeMenu}
            />
            <motion.div
              ref={panelRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-x-0 bottom-0 top-[calc(env(safe-area-inset-top)+3.75rem)] z-[60] flex flex-col overflow-y-auto border-t border-line bg-white pb-[env(safe-area-inset-bottom)] shadow-xl lg:hidden"
            >
              <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-4 py-5 sm:px-6">
                <p id={titleId} className="text-eyebrow text-muted-ink">
                  Navigation
                </p>
                <nav className="mt-3 flex flex-col" aria-label="Navigation mobile">
                  {navigation.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      className="min-h-12 border-b border-line py-3.5 text-base font-medium text-navy"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                <div className="mt-6 space-y-3 rounded-xl border border-line bg-surface p-4">
                  <a
                    href={telUrl}
                    className="flex min-h-11 items-center gap-3 text-sm font-semibold text-navy"
                  >
                    <Phone size={18} className="text-steel-blue" aria-hidden />
                    {company.phone}
                  </a>
                  <a
                    href={mailUrl}
                    className="flex min-h-11 items-center gap-3 break-all text-sm font-medium text-muted-ink"
                  >
                    <Mail size={18} className="shrink-0 text-steel-blue" aria-hidden />
                    {company.email}
                  </a>
                </div>

                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="mt-6 inline-flex min-h-12 items-center justify-center rounded-md bg-navy px-4 text-sm font-semibold text-white"
                >
                  Demander un devis
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
