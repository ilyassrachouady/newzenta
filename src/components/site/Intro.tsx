import { ArrowRight } from "lucide-react";
import { company } from "@/config/company";
import { media } from "@/data/media";
import { services } from "@/data/services";
import { AnimatedHeading, FadeIn, SectionLabel } from "./SectionHeading";

export function Intro() {
  return (
    <section id="qui-sommes-nous" className="bg-white py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <SectionLabel number="01">Qui sommes-nous</SectionLabel>

        <div className="mt-8 grid items-start gap-10 sm:mt-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <AnimatedHeading>
              Une entreprise claire
              <br />
              dans ses métiers
            </AnimatedHeading>
            <FadeIn className="mt-8" delay={0.08}>
              <ul className="space-y-3 border-t border-line pt-6">
                {services.map((s) => (
                  <li key={s.id}>
                    <a
                      href="#activites"
                      className="group inline-flex min-h-11 items-center gap-2.5 text-[0.95rem] font-semibold text-steel-blue hover:text-navy sm:text-base"
                    >
                      <span className="text-eyebrow text-safety">{s.number}</span>
                      {s.title}
                      <ArrowRight
                        size={14}
                        className="opacity-60 transition-opacity sm:opacity-0 sm:group-hover:opacity-100"
                        aria-hidden
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>

          <FadeIn delay={0.1} className="space-y-6">
            <div>
              <p className="text-[1.05rem] leading-[1.7] text-muted-ink md:text-[1.1rem]">
                {company.name} intervient dans trois domaines complémentaires : la{" "}
                <strong className="font-semibold text-navy">charpente métallique</strong>,
                la{" "}
                <strong className="font-semibold text-navy">chaudronnerie industrielle</strong>{" "}
                et la{" "}
                <strong className="font-semibold text-navy">tuyauterie industrielle</strong>.
              </p>
              <p className="mt-5 text-[1.05rem] leading-[1.7] text-muted-ink md:text-[1.1rem]">
                Chaque demande est étudiée selon les caractéristiques du projet et les
                informations communiquées. L&apos;objectif : une réponse claire, adaptée,
                et fidèle au périmètre convenu.
              </p>
              <a
                href="#moyens"
                className="mt-6 inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold text-steel-blue hover:text-navy"
              >
                Comment nous intervenons
                <ArrowRight size={14} aria-hidden />
              </a>
            </div>

            <div className="overflow-hidden rounded-xl border border-line shadow-[0_12px_30px_rgba(16,44,68,0.06)]">
              <img
                src={media.metalDetail.src}
                alt={media.metalDetail.alt}
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
