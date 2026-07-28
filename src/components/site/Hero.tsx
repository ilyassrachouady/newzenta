import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen w-full overflow-hidden bg-industrial">
      {/* Background image */}
      <div className="absolute inset-0">
        <motion.img
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease }}
          src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=2400&q=80"
          alt="Vue cinématique d'une structure métallique industrielle"
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-industrial/70 via-industrial/60 to-industrial" />
        <div className="grid-lines absolute inset-0 opacity-40" />
        {/* structural mask reveals */}
        <motion.div
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ delay: 0.4, duration: 1.2, ease }}
          className="absolute inset-y-0 left-0 w-1/3 origin-bottom bg-industrial"
        />
        <motion.div
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ delay: 0.6, duration: 1.2, ease }}
          className="absolute inset-y-0 left-1/3 w-1/3 origin-top bg-industrial"
        />
        <motion.div
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ delay: 0.8, duration: 1.2, ease }}
          className="absolute inset-y-0 left-2/3 w-1/3 origin-bottom bg-industrial"
        />
      </div>

      {/* Corner engineering marks */}
      <div className="pointer-events-none absolute inset-6 z-10 lg:inset-10">
        <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-primary" />
        <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-primary" />
        <span className="absolute left-0 bottom-0 h-4 w-4 border-l border-b border-primary" />
        <span className="absolute right-0 bottom-0 h-4 w-4 border-r border-b border-primary" />
      </div>

      <div className="relative z-20 mx-auto flex min-h-screen max-w-[1400px] flex-col justify-end px-6 pb-24 pt-40 lg:px-10 lg:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8, ease }}
          className="mb-8 flex items-center gap-3"
        >
          <span className="h-px w-10 bg-primary" />
          <span className="text-mono text-[10px] text-light-steel">
            Construction métallique • Maroc
          </span>
        </motion.div>

        <h1 className="max-w-5xl font-display text-5xl font-semibold leading-[0.95] tracking-tight text-offwhite sm:text-6xl md:text-7xl lg:text-[92px]">
          {["Nous donnons forme", "à vos ambitions"].map((line, i) => (
            <motion.span
              key={line}
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.5 + i * 0.15, duration: 0.9, ease }}
              className="block overflow-hidden"
            >
              <span className="block">{line}</span>
            </motion.span>
          ))}
          <motion.span
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.9, ease }}
            className="block"
          >
            <span className="metallic-text italic">en acier.</span>
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 0.8, ease }}
          className="mt-10 max-w-xl text-base leading-relaxed text-light-steel md:text-lg"
        >
          Charpente métallique, chaudronnerie et tuyauterie industrielle&nbsp;: des
          solutions conçues avec précision pour répondre aux exigences de chaque
          projet.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.8, ease }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-sm bg-primary px-7 py-4 text-sm font-medium uppercase tracking-widest text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            Étudier mon projet
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#expertise"
            className="inline-flex items-center gap-3 rounded-sm border border-white/25 px-7 py-4 text-sm font-medium uppercase tracking-widest text-offwhite transition-colors hover:border-primary hover:text-primary"
          >
            Découvrir notre expertise
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="mt-16 flex flex-wrap gap-x-10 gap-y-3 border-t border-white/10 pt-8"
        >
          {["Charpente métallique", "Chaudronnerie", "Tuyauterie industrielle"].map((c, i) => (
            <div key={c} className="flex items-center gap-3">
              <span className="text-mono text-[10px] text-primary">0{i + 1}</span>
              <span className="text-mono text-[11px] text-light-steel">{c}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#expertise"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-light-steel"
        aria-label="Découvrir la suite"
      >
        <span className="text-mono text-[10px]">Découvrir</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}
