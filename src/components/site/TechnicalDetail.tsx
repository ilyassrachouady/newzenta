import { ArrowRight } from "lucide-react";
import { media } from "@/data/media";
import { AnimatedHeading, FadeIn, SectionLabel } from "./SectionHeading";

export function TechnicalDetail() {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 grid-tech opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <figure className="overflow-hidden rounded-2xl border border-line shadow-[0_18px_40px_rgba(16,44,68,0.08)]">
              <img
                src={media.blueprintsTools.src}
                alt="Plans techniques et outillage — image illustrative"
                width={1400}
                height={1120}
                loading="lazy"
                decoding="async"
                className="aspect-[5/4] w-full object-cover"
              />
              <figcaption className="border-t border-line bg-surface px-4 py-2.5 text-xs text-muted-ink sm:px-5">
                Image illustrative — préparation technique d&apos;un projet métallique
              </figcaption>
            </figure>
          </FadeIn>

          <div>
            <SectionLabel number="07">Précision</SectionLabel>
            <p className="text-eyebrow mt-5 text-steel-blue sm:mt-6">Précision et adaptation</p>
            <AnimatedHeading className="mt-3 sm:mt-4">
              Chaque projet possède ses propres contraintes
            </AnimatedHeading>
            <p className="mt-5 text-[1.05rem] leading-[1.7] text-muted-ink sm:mt-6 md:text-[1.125rem]">
              Les dimensions, les conditions du site, les plans disponibles et l&apos;usage
              prévu influencent la préparation de chaque intervention. ZENTA étudie ces
              éléments afin de proposer une réponse cohérente avec la demande.
            </p>
            <a
              href="#contact"
              className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-deep sm:mt-8 sm:w-fit"
            >
              Présenter votre besoin
              <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
