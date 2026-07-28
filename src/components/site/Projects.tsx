import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { AnimatedHeading, SectionLabel } from "./SectionHeading";

function ProjectCard({ p, className = "" }: { p: typeof projects[number]; className?: string }) {
  return (
    <motion.a
      href="#contact"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8 }}
      className={`group relative block overflow-hidden bg-graphite ${className}`}
    >
      <img
        src={p.image}
        alt={p.alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-industrial/95 via-industrial/30 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-industrial/0 transition-colors duration-500 group-hover:bg-industrial/40" />
      <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
        <div className="flex items-start justify-between">
          <span className="text-mono text-[10px] text-primary">{p.number}</span>
          <span className="text-mono text-[10px] text-light-steel">{p.category}</span>
        </div>
        <div>
          <h3 className="font-display text-xl text-offwhite md:text-2xl">{p.title}</h3>
          <div className="mt-4 flex items-center gap-2 text-mono text-[11px] text-primary opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            Voir le projet <ArrowUpRight size={14} />
          </div>
        </div>
      </div>
    </motion.a>
  );
}

export function Projects() {
  const [featured, tall1, tall2, wide] = projects;
  return (
    <section id="realisations" className="relative bg-industrial py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel number="05">Réalisations</SectionLabel>
            <AnimatedHeading className="mt-6 max-w-3xl text-offwhite">
              Des réalisations qui parlent<br />par leur structure.
            </AnimatedHeading>
          </div>
          <p className="max-w-sm text-mono text-[10px] leading-relaxed text-steel">
            Images de démonstration — elles seront remplacées par les réalisations
            de l'entreprise.
          </p>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3 md:grid-rows-[420px_320px]">
          <ProjectCard p={featured} className="md:col-span-2 md:row-span-1" />
          <ProjectCard p={tall1} className="md:row-span-2" />
          <ProjectCard p={tall2} />
          <ProjectCard p={wide} />
        </div>
      </div>
    </section>
  );
}
