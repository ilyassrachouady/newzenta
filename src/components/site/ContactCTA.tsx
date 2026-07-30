import { ArrowRight, Phone } from "lucide-react";
import { company, telUrl } from "@/config/company";
import { FadeIn } from "./SectionHeading";

export function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 sm:py-20 md:py-24">
      <div className="pointer-events-none absolute inset-0 grid-tech-dark opacity-50" aria-hidden />
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-gradient-to-l from-deep/80 to-transparent lg:block" aria-hidden />
      <div className="absolute left-0 top-0 h-1 w-24 bg-safety" aria-hidden />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <FadeIn className="max-w-3xl">
          <p className="text-eyebrow text-safety">Un projet à étudier ?</p>
          <h2 className="mt-4 font-display text-[clamp(1.75rem,6.5vw,2.75rem)] font-semibold tracking-tight text-balance text-white sm:mt-5">
            Parlons de votre besoin en construction métallique
          </h2>
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-[1.7] text-white/75 sm:mt-5 md:text-[1.125rem]">
            Transmettez les premières informations de votre projet afin d&apos;échanger sur
            sa nature, ses dimensions et les travaux recherchés.
          </p>
          <div className="mt-7 flex w-full max-w-md flex-col gap-3 sm:mt-9 sm:max-w-none sm:flex-row sm:flex-wrap">
            <a
              href="#contact"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-safety px-5 text-sm font-semibold text-white transition-colors hover:bg-[#e07d1c] sm:w-auto"
            >
              Demander un devis
              <ArrowRight size={16} aria-hidden />
            </a>
            <a
              href={telUrl}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              <Phone size={16} aria-hidden />
              <span className="sm:hidden">Appeler</span>
              <span className="hidden sm:inline">Appeler le {company.phone}</span>
              <span className="sr-only sm:hidden">{company.phone}</span>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
