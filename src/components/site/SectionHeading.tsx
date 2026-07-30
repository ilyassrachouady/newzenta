import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export function SectionLabel({
  number,
  children,
  tone = "light",
}: {
  number: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
}) {
  const muted = tone === "dark" ? "text-white/55" : "text-muted-ink";
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="text-eyebrow text-safety">{number}</span>
      <span className="hidden h-px w-8 origin-left bg-safety/80 sm:block" />
      <span className={`text-eyebrow min-w-0 ${muted}`}>{children}</span>
    </div>
  );
}

export function AnimatedHeading({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.65, ease }}
      className={`font-display text-[clamp(1.75rem,6.5vw,2.75rem)] font-semibold tracking-tight text-balance text-navy ${className}`}
    >
      {children}
    </motion.h2>
  );
}

export function FadeIn({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-32px" }}
      transition={{ duration: 0.55, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Shared section shell padding for mobile consistency */
export const sectionPad = "px-4 py-16 sm:px-6 sm:py-20 md:py-28 lg:px-10";
