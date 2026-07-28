import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Phone, Mail } from "lucide-react";
import { company, mailUrl, telUrl, whatsappUrl } from "@/config/company";

export function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-industrial py-28 md:py-36">
      {/* Welding glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[120px] weld-glow" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-weld/30 blur-[80px] weld-glow" />
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-20" />

      <div className="relative mx-auto max-w-[1100px] px-6 text-center lg:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mx-auto max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-offwhite md:text-6xl lg:text-7xl"
        >
          Un projet de construction<br />
          <span className="metallic-text">métallique ?</span>
        </motion.h2>
        <p className="mx-auto mt-8 max-w-2xl text-base text-light-steel md:text-lg">
          Présentez-nous votre besoin. Nous vous recontacterons pour étudier
          les premières informations techniques de votre projet.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-sm bg-primary px-7 py-4 text-sm font-medium uppercase tracking-widest text-primary-foreground transition-transform hover:scale-[1.02]"
          >
            Demander une étude
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-sm border border-white/25 px-7 py-4 text-sm font-medium uppercase tracking-widest text-offwhite transition-colors hover:border-primary hover:text-primary"
          >
            <MessageCircle size={16} /> Écrire sur WhatsApp
          </a>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 border-t border-white/10 pt-8 text-sm text-light-steel">
          <a href={telUrl} className="inline-flex items-center gap-2 hover:text-primary">
            <Phone size={14} className="text-primary" /> {company.phone}
          </a>
          <a href={mailUrl} className="inline-flex items-center gap-2 hover:text-primary">
            <Mail size={14} className="text-primary" /> {company.email}
          </a>
        </div>
      </div>
    </section>
  );
}
