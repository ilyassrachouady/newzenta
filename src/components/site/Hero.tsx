import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Building2, Flame, Wrench } from "lucide-react";
import { company } from "@/config/company";
import { services } from "@/data/services";

const ease = [0.22, 1, 0.36, 1] as const;
const SLIDE_MS = 5500;

const icons = {
  charpente: Building2,
  chaudronnerie: Flame,
  tuyauterie: Wrench,
} as const;

const slides = [
  {
    id: "charpente",
    src: "/images/hero/hero-01-charpente.jpg",
    alt: "Hall de construction métallique avec charpente en acier",
    label: "Charpente métallique",
  },
  {
    id: "chaudronnerie",
    src: "/images/hero/hero-02-chaudronnerie.jpg",
    alt: "Soudure et chaudronnerie industrielle en atelier",
    label: "Chaudronnerie",
  },
  {
    id: "tuyauterie",
    src: "/images/hero/hero-03-tuyauterie.jpg",
    alt: "Réseau de tuyauterie industrielle",
    label: "Tuyauterie industrielle",
  },
] as const;

const headline = ["Des solutions métalliques", "conçues pour vos projets"];

export function Hero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [isMd, setIsMd] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsMd(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [reduce, index]);

  useEffect(() => {
    slides.forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });
  }, []);

  const active = slides[index];

  return (
    <section id="accueil" className="relative scroll-mt-20 bg-white">
      <div className="relative min-h-[min(70svh,640px)] overflow-hidden md:min-h-[82vh]">
        <div className="absolute inset-0" aria-hidden>
          <AnimatePresence mode="sync">
            <motion.div
              key={active.id}
              className="absolute inset-0"
              initial={reduce ? false : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: reduce ? 0 : 1.1, ease }}
            >
              <motion.img
                src={active.src}
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-[center_35%] md:object-center"
                width={1536}
                height={1024}
                fetchPriority="high"
                animate={reduce || !isMd ? undefined : { scale: [1, 1.06] }}
                transition={
                  reduce || !isMd
                    ? undefined
                    : { duration: SLIDE_MS / 1000, ease: "linear" }
                }
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <span className="sr-only" aria-live="polite">
          Image {index + 1} sur {slides.length} : {active.label}
        </span>

        <div className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/70 to-navy/40 md:via-navy/62 md:to-navy/28" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-navy/20" />

        <motion.div
          aria-hidden
          className="absolute bottom-0 left-0 h-[3px] origin-left bg-safety"
          initial={reduce ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.35, ease }}
          style={{ width: "42%" }}
        />

        <div className="relative mx-auto flex max-w-[1280px] flex-col justify-center px-4 py-14 sm:px-6 sm:py-20 md:min-h-[82vh] md:py-24 lg:px-10">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1"
          >
            <motion.span
              className="hidden h-px w-8 origin-left bg-safety sm:block"
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.4, ease }}
            />
            <p className="text-eyebrow text-[0.7rem] text-safety sm:text-[0.6875rem]">
              Construction métallique · Chaudronnerie · Tuyauterie
            </p>
          </motion.div>

          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2rem,8.5vw,3.35rem)] font-semibold leading-[1.12] tracking-tight text-balance text-white">
            {headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.35 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/85 md:mt-6 md:text-lg"
          >
            {company.name} réalise des travaux de{" "}
            <strong className="font-semibold text-white">charpente métallique</strong>, de{" "}
            <strong className="font-semibold text-white">chaudronnerie</strong> et de{" "}
            <strong className="font-semibold text-white">tuyauterie industrielle</strong> —
            du cadrage de votre besoin jusqu&apos;à l&apos;intervention.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.75, ease }}
            className="mt-7 flex w-full max-w-md flex-col gap-3 sm:mt-9 sm:max-w-none sm:flex-row sm:flex-wrap"
          >
            <a
              href="#contact"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-safety px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#e07d1c] sm:w-auto"
            >
              Parler de votre projet
              <ArrowRight size={16} aria-hidden />
            </a>
            <a
              href="#activites"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-md border border-white/40 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:w-auto"
            >
              Voir nos 3 activités
            </a>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.95, duration: 0.5 }}
            className="mt-8 flex flex-col gap-3 pb-6 sm:mt-10 sm:flex-row sm:items-center sm:gap-6 md:pb-10"
          >
            <div className="flex items-center gap-1" role="tablist" aria-label="Photos du hero">
              {slides.map((slide, i) => {
                const isActive = i === index;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Afficher : ${slide.label}`}
                    onClick={() => setIndex(i)}
                    className="relative flex h-11 w-11 items-center justify-center"
                  >
                    <span
                      className={`relative block h-1.5 overflow-hidden rounded-full transition-all ${
                        isActive ? "w-9 bg-white/25" : "w-5 bg-white/25"
                      }`}
                    >
                      {isActive && !reduce && (
                        <motion.span
                          key={`progress-${index}`}
                          className="absolute inset-y-0 left-0 rounded-full bg-safety"
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
                        />
                      )}
                      {isActive && reduce && (
                        <span className="absolute inset-0 rounded-full bg-safety" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={active.id}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="text-eyebrow text-white/70"
              >
                {String(index + 1).padStart(2, "0")} — {active.label}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          <motion.a
            href="#qui-sommes-nous"
            aria-label="Défiler vers le contenu"
            className="mt-2 inline-flex w-fit items-center gap-2 text-eyebrow text-white/55 transition-colors hover:text-white md:mt-4"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.05, duration: 0.6 }}
          >
            Découvrir
            <motion.span
              animate={reduce ? undefined : { y: [0, 5, 0] }}
              transition={
                reduce ? undefined : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <ArrowDown size={14} aria-hidden />
            </motion.span>
          </motion.a>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-6 max-w-[1280px] px-4 sm:-mt-10 sm:px-6 lg:-mt-14 lg:px-10">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease }}
          className="grid overflow-hidden rounded-xl border border-line bg-white shadow-[0_18px_50px_rgba(16,44,68,0.12)] md:grid-cols-3"
        >
          {services.map((service, i) => {
            const Icon = icons[service.id as keyof typeof icons] ?? Building2;
            return (
              <motion.button
                key={service.id}
                type="button"
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1 + i * 0.08, ease }}
                className={`group flex min-h-[4.5rem] gap-3 px-4 py-5 text-left transition-colors sm:gap-4 sm:px-6 sm:py-6 md:px-7 md:py-7 ${
                  index === i ? "bg-soft-blue/80" : "hover:bg-soft-blue/70"
                } ${
                  i < services.length - 1
                    ? "border-b border-line md:border-b-0 md:border-r"
                    : ""
                }`}
              >
                <span
                  className={`mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    index === i
                      ? "bg-navy text-white"
                      : "bg-soft-blue text-steel-blue group-hover:bg-navy group-hover:text-white"
                  }`}
                >
                  <Icon size={20} aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="text-eyebrow text-safety">{service.number}</span>
                  <span
                    className={`mt-1 block font-display text-base font-semibold transition-colors sm:text-lg ${
                      index === i ? "text-steel-blue" : "text-navy group-hover:text-steel-blue"
                    }`}
                  >
                    {service.shortLabel}
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-muted-ink">
                    {service.tagline}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
