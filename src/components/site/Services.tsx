import { ArrowUpRight, Check } from "lucide-react";
import { company } from "@/config/company";
import { services } from "@/data/services";
import { AnimatedHeading, FadeIn, SectionLabel } from "./SectionHeading";

export function Services() {
  return (
    <section id="activites" className="bg-surface py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <SectionLabel number="02">Nos activités</SectionLabel>
          <AnimatedHeading className="mt-5 sm:mt-6">
            Trois métiers, un interlocuteur clair
          </AnimatedHeading>
          <p className="mt-4 text-[1.05rem] leading-[1.7] text-muted-ink sm:mt-5 md:text-[1.125rem]">
            Voici exactement ce que {company.name} peut étudier et réaliser pour votre projet.
          </p>
        </div>

        <div className="mt-10 space-y-6 sm:mt-14 sm:space-y-7">
          {services.map((service, index) => {
            const reverse = index % 2 === 1;
            return (
              <FadeIn key={service.id} delay={index * 0.05}>
                <article className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_10px_30px_rgba(16,44,68,0.04)]">
                  <div
                    className={`grid lg:grid-cols-2 ${reverse ? "lg:[&>div:first-child]:order-2" : ""}`}
                  >
                    <div className="relative aspect-[16/11] overflow-hidden lg:aspect-auto lg:min-h-[400px]">
                      <img
                        src={service.image}
                        alt={service.alt}
                        width={1600}
                        height={1100}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out [@media(hover:hover)]:hover:scale-[1.03]"
                      />
                      <span className="absolute left-5 top-5 rounded-md bg-white/95 px-2.5 py-1 text-eyebrow text-safety shadow-sm">
                        {service.number}
                      </span>
                    </div>

                    <div className="flex min-h-[400px] flex-col p-6 sm:p-8 md:p-10 lg:p-12">
                      <p className="text-eyebrow text-steel-blue">{service.tagline}</p>
                      <h3 className="mt-3 font-display text-2xl font-semibold text-navy md:text-[1.75rem]">
                        {service.title}
                      </h3>
                      <p className="mt-4 text-[1.05rem] leading-[1.7] text-muted-ink">
                        {service.description}
                      </p>
                      <ul className="mt-6 space-y-2.5">
                        {service.scope.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[0.95rem] leading-relaxed text-ink"
                          >
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-soft-blue text-steel-blue">
                              <Check size={12} aria-hidden />
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-8">
                        <a
                          href="#contact"
                          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-deep sm:w-fit"
                        >
                          Demander un devis
                          <ArrowUpRight size={16} aria-hidden />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
