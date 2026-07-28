import { motion } from "framer-motion";

export function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-mono text-[10px] text-primary">{number}</span>
      <span className="h-px w-8 bg-primary/60" />
      <span className="text-mono text-[10px] text-steel">{children}</span>
    </div>
  );
}

export function AnimatedHeading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl ${className}`}
    >
      {children}
    </motion.h2>
  );
}
