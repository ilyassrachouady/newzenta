import { useEffect, useMemo, useRef, useState } from "react";
import { company } from "@/config/company";
import { projectFilters, projects } from "@/data/projects";
import { AnimatedHeading, FadeIn, SectionLabel } from "./SectionHeading";

type Filter = (typeof projectFilters)[number];

export function Projects() {
  const [filter, setFilter] = useState<Filter>("Tous");
  const filtersRef = useRef<HTMLDivElement>(null);
  const hasInteracted = useRef(false);

  const filtered = useMemo(
    () =>
      filter === "Tous" ? projects : projects.filter((p) => p.category === filter),
    [filter],
  );

  useEffect(() => {
    // Skip on mount so filter centering doesn't scroll the page mid-load.
    if (!hasInteracted.current) return;
    const el = filtersRef.current?.querySelector<HTMLElement>(`[data-filter="${filter}"]`);
    el?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [filter]);

  return (
    <section id="realisations" className="bg-surface py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <SectionLabel number="06">Galerie</SectionLabel>
            <AnimatedHeading className="mt-5 sm:mt-6">
              Réalisations et exemples de projets
            </AnimatedHeading>
            <p className="mt-4 text-[1.05rem] leading-[1.7] text-muted-ink sm:mt-5">
              Sélection d&apos;images illustratives — elles ne représentent pas des
              réalisations nominatives de {company.name}.
            </p>
          </div>

          <div
            ref={filtersRef}
            role="tablist"
            aria-label="Filtrer par activité"
            className="flex gap-2 overflow-x-auto overscroll-x-contain pb-1 [-ms-overflow-style:none] [scrollbar-width:none] snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
          >
            {projectFilters.map((item) => {
              const active = item === filter;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  data-filter={item}
                  aria-selected={active}
                  onClick={() => {
                    hasInteracted.current = true;
                    setFilter(item);
                  }}
                  className={`min-h-11 shrink-0 snap-start rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? "border-navy bg-navy text-white"
                      : "border-line bg-white text-navy/70 hover:border-steel-blue hover:text-steel-blue"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-4 min-[420px]:grid-cols-2 sm:mt-12 sm:gap-5 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <FadeIn key={project.id} delay={i * 0.04}>
              <article className="group relative overflow-hidden rounded-2xl border border-line bg-navy shadow-[0_8px_24px_rgba(16,44,68,0.06)]">
                <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/6]">
                  <img
                    src={project.image}
                    alt={project.alt}
                    width={1400}
                    height={1680}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 [@media(hover:hover)]:group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <span className="text-eyebrow text-safety">{project.number}</span>
                    <h3 className="mt-2 font-display text-xl font-semibold text-white sm:text-[1.35rem]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-white/70">{project.category}</p>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
