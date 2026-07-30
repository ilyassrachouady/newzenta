import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { meansTabs } from "@/data/process";
import { AnimatedHeading, SectionLabel } from "./SectionHeading";

export function Means() {
  const [active, setActive] = useState(meansTabs[0].id);
  const current = meansTabs.find((t) => t.id === active) ?? meansTabs[0];
  const tablistRef = useRef<HTMLDivElement>(null);
  const hasInteracted = useRef(false);

  useEffect(() => {
    // Only horizontally center a tab after the user picks one — never on mount
    // (scrollIntoView would otherwise jump the page to this mid-page section).
    if (!hasInteracted.current) return;
    const el = tablistRef.current?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [active]);

  return (
    <section id="moyens" className="bg-white py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <SectionLabel number="03">Nos moyens</SectionLabel>
          <AnimatedHeading className="mt-5 sm:mt-6">Nos moyens d&apos;intervention</AnimatedHeading>
          <p className="mt-4 text-[1.05rem] leading-[1.7] text-muted-ink sm:mt-5 md:text-[1.125rem]">
            Une organisation claire autour de l&apos;étude, de la préparation et du montage,
            adaptée à chaque projet.
          </p>
        </div>

        <div
          ref={tablistRef}
          role="tablist"
          aria-label="Moyens d'intervention"
          className="mt-8 flex gap-2 overflow-x-auto overscroll-x-contain rounded-xl border border-line bg-surface p-2 [-ms-overflow-style:none] [scrollbar-width:none] snap-x snap-mandatory sm:mt-10 sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden"
        >
          {meansTabs.map((tab) => {
            const isActive = tab.id === active;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                data-tab={tab.id}
                aria-selected={isActive}
                id={`tab-${tab.id}`}
                aria-controls={`panel-${tab.id}`}
                onClick={() => {
                  hasInteracted.current = true;
                  setActive(tab.id);
                }}
                className={`min-h-11 shrink-0 snap-start rounded-lg px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-navy text-white shadow-sm"
                    : "text-navy/70 hover:bg-white hover:text-navy"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface sm:mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              id={`panel-${current.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${current.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="grid lg:grid-cols-2"
            >
              <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[5/3] lg:aspect-auto lg:min-h-[420px]">
                <img
                  src={current.image}
                  alt={current.alt}
                  width={1600}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-5 sm:p-7 md:p-10 lg:p-12">
                <h3 className="font-display text-xl font-semibold text-navy sm:text-2xl md:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-3 text-[1.05rem] leading-[1.7] text-muted-ink sm:mt-4">
                  {current.description}
                </p>
                <ul className="mt-5 space-y-3 sm:mt-7">
                  {current.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-ink md:text-base">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-soft-blue text-steel-blue">
                        <Check size={12} aria-hidden />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-deep sm:mt-8 sm:w-fit"
                >
                  Demander un devis
                  <ArrowRight size={16} aria-hidden />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
