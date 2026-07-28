import { motion } from "framer-motion";
import { AnimatedHeading, SectionLabel } from "./SectionHeading";

const principles = [
  { n: "01", t: "Précision", d: "Chaque assemblage est étudié pour répondre exactement aux exigences du projet." },
  { n: "02", t: "Maîtrise technique", d: "De l'étude aux finitions, les étapes sont contrôlées à chaque niveau." },
  { n: "03", t: "Fiabilité", d: "Un travail structuré et durable, adapté aux environnements industriels." },
];

export function Intro() {
  return (
    <section id="expertise" className="relative bg-offwhite py-24 text-industrial md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <div>
            <SectionLabel number="01">Notre savoir-faire</SectionLabel>
            <AnimatedHeading className="mt-6 text-industrial">
              Des structures solides.<br />
              <span className="text-steel">Une exécution précise.</span>
            </AnimatedHeading>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-industrial/70 md:text-lg">
              Nous accompagnons les entreprises et porteurs de projets dans la
              conception et la réalisation de solutions métalliques adaptées à
              leurs contraintes techniques, fonctionnelles et industrielles.
            </p>

            <div className="mt-14 space-y-8 border-t border-industrial/15 pt-10">
              {principles.map((p, i) => (
                <motion.div
                  key={p.t}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.7 }}
                  className="grid grid-cols-[auto_1fr] gap-6"
                >
                  <span className="text-mono text-xs text-primary">{p.n}</span>
                  <div>
                    <h3 className="font-display text-xl text-industrial">{p.t}</h3>
                    <p className="mt-2 text-sm text-industrial/60">{p.d}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right image with steel-frame reveal */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-[4/5] overflow-hidden bg-graphite"
            >
              <motion.img
                initial={{ scale: 1.2 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80"
                alt="Ouvrier soudeur travaillant sur une structure métallique"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 1 }}
                className="absolute inset-x-6 top-6 h-px origin-left bg-primary"
              />
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 1 }}
                className="absolute left-6 inset-y-6 w-px origin-top bg-primary"
              />
              <div className="absolute bottom-6 left-6 flex items-center gap-3 text-offwhite">
                <span className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-mono text-[10px]">Atelier · assemblage</span>
              </div>
            </motion.div>
            {/* Dimension marks */}
            <div className="text-mono absolute -left-2 top-1/2 -translate-y-1/2 -rotate-90 text-[9px] text-industrial/40">
              Hauteur libre
            </div>
            <div className="text-mono absolute -right-2 top-1/2 -translate-y-1/2 rotate-90 text-[9px] text-industrial/40">
              Portée technique
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
