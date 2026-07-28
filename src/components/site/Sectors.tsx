import { motion } from "framer-motion";
import { Factory, Truck, Building2, Wrench, Layers } from "lucide-react";
import { sectors } from "@/data/process";
import { AnimatedHeading, SectionLabel } from "./SectionHeading";

const icons = [Factory, Truck, Building2, Wrench, Layers];

export function Sectors() {
  return (
    <section className="relative bg-offwhite py-24 text-industrial md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="max-w-3xl">
          <SectionLabel number="07">Secteurs</SectionLabel>
          <AnimatedHeading className="mt-6 text-industrial">
            Des solutions adaptées à<br />différents environnements.
          </AnimatedHeading>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {sectors.map((s, i) => {
            const Icon = icons[i] ?? Factory;
            return (
              <motion.div
                key={s}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.6 }}
                className="group flex flex-col justify-between border border-industrial/15 bg-white p-6 transition-colors hover:border-primary"
              >
                <Icon size={26} className="text-industrial/70 transition-colors group-hover:text-primary" />
                <div className="mt-16">
                  <div className="text-mono text-[10px] text-primary">0{i + 1}</div>
                  <div className="mt-2 font-display text-lg text-industrial">{s}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
