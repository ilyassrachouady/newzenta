import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { processSteps } from "@/data/process";
import { AnimatedHeading, SectionLabel } from "./SectionHeading";

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 30%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="methode" className="relative bg-offwhite py-24 text-industrial md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="max-w-3xl">
          <SectionLabel number="04">Méthode</SectionLabel>
          <AnimatedHeading className="mt-6 text-industrial">
            Une méthode structurée<br />à chaque étape.
          </AnimatedHeading>
        </div>

        <div ref={ref} className="relative mt-20 pl-8 md:pl-0">
          {/* Rail */}
          <div className="absolute left-4 top-0 h-full w-px bg-industrial/15 md:left-1/2" />
          <motion.div
            style={{ height }}
            className="absolute left-4 top-0 w-px origin-top bg-primary md:left-1/2"
          />

          <ol className="space-y-16">
            {processSteps.map((s, i) => {
              const right = i % 2 === 1;
              return (
                <motion.li
                  key={s.number}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7 }}
                  className="relative grid md:grid-cols-2 md:gap-16"
                >
                  <span className="absolute left-4 top-2 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-primary ring-4 ring-offwhite md:left-1/2" />
                  <div className={`${right ? "md:col-start-2" : ""}`}>
                    <div className="text-mono text-[11px] text-primary">Étape {s.number}</div>
                    <h3 className="mt-3 font-display text-2xl text-industrial md:text-3xl">{s.title}</h3>
                    <p className="mt-3 max-w-md text-sm text-industrial/70">{s.description}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
