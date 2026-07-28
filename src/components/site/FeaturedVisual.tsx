import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const annotations = [
  { label: "Structure", x: "12%", y: "22%" },
  { label: "Assemblage", x: "68%", y: "35%" },
  { label: "Contrôle", x: "28%", y: "68%" },
  { label: "Installation", x: "78%", y: "78%" },
];

export function FeaturedVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="relative h-[80vh] min-h-[520px] overflow-hidden bg-industrial">
      <motion.div style={{ x }} className="absolute inset-0 -left-[8%] -right-[8%]">
        <img
          src="https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=2400&q=80"
          alt="Structure métallique en cours de montage sur site"
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </motion.div>
      <div className="absolute inset-0 bg-industrial/60" />

      {/* Annotations */}
      {annotations.map((a, i) => (
        <motion.div
          key={a.label}
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 + i * 0.15, duration: 0.6 }}
          className="absolute z-10 flex items-center gap-3"
          style={{ left: a.x, top: a.y }}
        >
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
          </span>
          <span className="h-px w-10 bg-primary/60" />
          <span className="text-mono text-[10px] text-offwhite">{a.label}</span>
        </motion.div>
      ))}

      <div className="relative z-20 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 pb-16 lg:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="max-w-4xl font-display text-4xl font-semibold leading-tight text-offwhite md:text-6xl lg:text-7xl"
        >
          De l'étude technique<br />
          <span className="text-outline">au montage sur site.</span>
        </motion.h2>
      </div>
    </section>
  );
}
