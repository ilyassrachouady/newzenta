import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { AnimatedHeading, SectionLabel } from "./SectionHeading";

export function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="relative overflow-hidden bg-industrial py-24 md:py-32">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel number="02">Services</SectionLabel>
            <AnimatedHeading className="mt-6 max-w-3xl text-offwhite">
              Une expertise complète<br />du métal.
            </AnimatedHeading>
          </div>
          <p className="max-w-md text-sm text-light-steel">
            Trois métiers complémentaires pour concevoir, fabriquer et installer
            des solutions métalliques industrielles.
          </p>
        </div>

        {/* Desktop expanding panels */}
        <div
          className="mt-16 hidden gap-4 lg:grid"
          style={{
            gridTemplateColumns: services.map((_, i) => (i === active ? "3fr" : "1fr")).join(" "),
            transition: "grid-template-columns 700ms cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          {services.map((s, i) => (
            <button
              key={s.id}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`group relative h-[560px] overflow-hidden border border-white/10 text-left transition-colors ${
                i === active ? "bg-graphite" : "bg-industrial hover:bg-graphite/70"
              }`}
            >
              <img
                src={s.image}
                alt={s.alt}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                  i === active ? "opacity-40 scale-105" : "opacity-0"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-industrial via-industrial/70 to-transparent" />
              <div className="relative flex h-full flex-col justify-between p-8">
                <div className="flex items-start justify-between">
                  <span className="text-mono text-[10px] text-primary">{s.number}</span>
                  <ArrowUpRight
                    size={18}
                    className={`text-light-steel transition-opacity ${i === active ? "opacity-100" : "opacity-40"}`}
                  />
                </div>
                <div>
                  <h3
                    className={`font-display text-2xl leading-tight text-offwhite lg:text-3xl ${
                      i === active ? "" : "[writing-mode:vertical-rl] rotate-180 lg:[writing-mode:horizontal-tb] lg:rotate-0"
                    }`}
                  >
                    {s.title}
                  </h3>
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: i === active ? 1 : 0,
                      height: i === active ? "auto" : 0,
                    }}
                    transition={{ duration: 0.5 }}
                    className="overflow-hidden"
                  >
                    <p className="mt-5 max-w-lg text-sm leading-relaxed text-light-steel">
                      {s.description}
                    </p>
                    <div className="mt-6 h-px w-16 bg-primary" />
                    <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2">
                      {s.capabilities.map((c) => (
                        <li key={c} className="text-mono text-[11px] text-light-steel">
                          — {c}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Mobile cards */}
        <div className="mt-12 space-y-4 lg:hidden">
          {services.map((s) => (
            <div key={s.id} className="overflow-hidden border border-white/10 bg-graphite">
              <div className="relative aspect-[16/9]">
                <img src={s.image} alt={s.alt} loading="lazy" className="h-full w-full object-cover opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite" />
                <span className="text-mono absolute left-5 top-5 text-[10px] text-primary">{s.number}</span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl text-offwhite">{s.title}</h3>
                <p className="mt-3 text-sm text-light-steel">{s.description}</p>
                <div className="mt-4 h-px w-12 bg-primary" />
                <ul className="mt-4 space-y-2">
                  {s.capabilities.map((c) => (
                    <li key={c} className="text-mono text-[11px] text-light-steel">— {c}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
