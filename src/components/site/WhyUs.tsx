import { motion } from "framer-motion";
import { advantages } from "@/data/process";
import { AnimatedHeading, SectionLabel } from "./SectionHeading";

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-industrial py-24 md:py-32">
      {/* Giant outlined background */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center">
        <div className="text-outline whitespace-nowrap font-display text-[18vw] font-bold leading-none">
          ACIER · PRÉCISION
        </div>
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="max-w-3xl">
          <SectionLabel number="06">Pourquoi nous</SectionLabel>
          <AnimatedHeading className="mt-6 text-offwhite">
            Un partenaire technique<br />pour vos projets métalliques.
          </AnimatedHeading>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {advantages.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.7 }}
              className="border border-white/10 bg-graphite/70 p-6 backdrop-blur"
            >
              <div className="text-mono text-[10px] text-primary">0{i + 1}</div>
              <h3 className="mt-6 font-display text-lg text-offwhite">{a.title}</h3>
              <p className="mt-3 text-sm text-light-steel/80">{a.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
