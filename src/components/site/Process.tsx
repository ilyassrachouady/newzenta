import { processSteps } from "@/data/process";
import { AnimatedHeading, FadeIn, SectionLabel } from "./SectionHeading";

export function Process() {
  return (
    <section id="methode" className="bg-white py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl">
          <SectionLabel number="05">Méthode</SectionLabel>
          <AnimatedHeading className="mt-5 sm:mt-6">
            Une méthode claire, du besoin à l&apos;intervention
          </AnimatedHeading>
        </div>

        <div className="relative mt-12 sm:mt-16">
          <div
            className="absolute bottom-4 left-7 top-4 w-[3px] bg-steel-blue/50 md:hidden"
            aria-hidden
          />
          <div
            className="absolute left-0 right-0 top-7 hidden h-[3px] bg-steel-blue/50 md:block"
            aria-hidden
          />
          <ol className="grid gap-8 md:grid-cols-4 md:gap-8">
            {processSteps.map((step, i) => (
              <FadeIn key={step.number} delay={i * 0.06} className="relative">
                <li className="flex gap-4 md:block">
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[3px] border-steel-blue bg-white font-display text-lg font-bold text-steel-blue shadow-[0_0_0_6px_#fff] md:mb-8 md:h-16 md:w-16 md:text-xl">
                    {step.number}
                  </div>
                  <div className="min-w-0 pt-2 md:pt-0">
                    <h3 className="font-display text-xl font-semibold text-navy md:text-[1.35rem]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[1.02rem] leading-[1.7] text-muted-ink">
                      {step.description}
                    </p>
                  </div>
                </li>
              </FadeIn>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
