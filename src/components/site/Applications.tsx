import { ArrowRight } from "lucide-react";
import { applications } from "@/data/applications";
import { AnimatedHeading, FadeIn, SectionLabel } from "./SectionHeading";

export function Applications() {
  return (
    <section id="applications" className="bg-soft-blue/50 py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <SectionLabel number="04">Applications</SectionLabel>
          <AnimatedHeading className="mt-5 sm:mt-6">Applications et types de projets</AnimatedHeading>
          <p className="mt-4 text-[1.05rem] leading-[1.7] text-muted-ink sm:mt-5 md:text-[1.125rem]">
            Les types d&apos;ouvrages et d&apos;interventions liés à nos trois métiers —
            pour identifier rapidement le besoin à nous transmettre.
          </p>
        </div>

        <div className="mt-10 grid gap-4 min-[420px]:grid-cols-2 sm:mt-12 sm:gap-5 lg:grid-cols-3">
          {applications.map((item, i) => (
            <FadeIn key={item.id} delay={i * 0.04}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 [@media(hover:hover)]:group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-display text-lg font-semibold text-navy sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[0.95rem] leading-[1.65] text-muted-ink sm:mt-3 sm:text-base">
                    {item.description}
                  </p>
                  <a
                    href="#contact"
                    className="mt-4 inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold text-steel-blue hover:text-navy sm:mt-5"
                  >
                    Présenter un projet
                    <ArrowRight size={14} aria-hidden />
                  </a>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
