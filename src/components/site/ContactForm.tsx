import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Check, Loader2, Upload } from "lucide-react";
import { AnimatedHeading, SectionLabel } from "./SectionHeading";

const schema = z.object({
  name: z.string().trim().min(2, "Nom trop court").max(100),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  phone: z.string().trim().min(6, "Téléphone requis").max(30),
  email: z.string().trim().email("Email invalide").max(160),
  city: z.string().trim().max(80).optional().or(z.literal("")),
  projectType: z.string().min(1, "Sélectionnez un type de projet"),
  service: z.string().min(1, "Sélectionnez un service"),
  message: z.string().trim().min(10, "Décrivez brièvement votre besoin").max(2000),
  date: z.string().optional().or(z.literal("")),
  contactMethod: z.enum(["phone", "email", "whatsapp"]),
  consent: z.literal(true, { errorMap: () => ({ message: "Consentement requis" }) }),
  // honeypot
  website: z.string().max(0).optional().or(z.literal("")),
});

type FormValues = z.infer<typeof schema>;

const projectTypes = [
  "Bâtiment industriel",
  "Hangar",
  "Extension",
  "Structure sur mesure",
  "Installation technique",
  "Maintenance ou adaptation",
  "Autre",
];
const serviceTypes = [
  "Charpente métallique",
  "Chaudronnerie",
  "Tuyauterie",
  "Plusieurs services",
];

const fieldClass =
  "w-full rounded-sm border border-white/15 bg-graphite/60 px-4 py-3 text-sm text-offwhite placeholder:text-steel focus:border-primary focus:outline-none focus:ring-0 transition-colors";
const labelClass = "text-mono text-[10px] text-light-steel";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState<string>("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { contactMethod: "phone" },
  });

  const onSubmit = async (_values: FormValues) => {
    // Frontend-only for the demo. Wire to an API route or Lovable server function later.
    await new Promise((r) => setTimeout(r, 900));
    setSubmitted(true);
    reset();
    setFileName("");
  };

  return (
    <section id="contact" className="relative bg-industrial py-24 md:py-32">
      <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
        <div className="max-w-3xl">
          <SectionLabel number="08">Contact</SectionLabel>
          <AnimatedHeading className="mt-6 text-offwhite">
            Décrivez votre projet.<br />
            <span className="text-outline">Nous vous répondons.</span>
          </AnimatedHeading>
        </div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-16 flex flex-col items-start gap-6 border border-primary/40 bg-graphite p-10"
            role="status"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Check size={22} />
            </span>
            <h3 className="font-display text-2xl text-offwhite">Merci</h3>
            <p className="max-w-xl text-sm text-light-steel">
              Votre demande a bien été transmise. Nous vous contacterons prochainement pour discuter de votre projet.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-mono text-[11px] text-primary hover:underline"
            >
              Envoyer une nouvelle demande →
            </button>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-16 grid gap-6 md:grid-cols-2"
            noValidate
          >
            {/* honeypot */}
            <input type="text" autoComplete="off" tabIndex={-1} aria-hidden {...register("website")} className="hidden" />

            <div>
              <label htmlFor="name" className={labelClass}>Nom complet *</label>
              <input id="name" className={`${fieldClass} mt-2`} {...register("name")} />
              {errors.name && <p className="mt-1 text-xs text-primary">{errors.name.message}</p>}
            </div>
            <div>
              <label htmlFor="company" className={labelClass}>Société</label>
              <input id="company" className={`${fieldClass} mt-2`} {...register("company")} />
            </div>
            <div>
              <label htmlFor="phone" className={labelClass}>Téléphone *</label>
              <input id="phone" type="tel" className={`${fieldClass} mt-2`} {...register("phone")} />
              {errors.phone && <p className="mt-1 text-xs text-primary">{errors.phone.message}</p>}
            </div>
            <div>
              <label htmlFor="email" className={labelClass}>Email *</label>
              <input id="email" type="email" className={`${fieldClass} mt-2`} {...register("email")} />
              {errors.email && <p className="mt-1 text-xs text-primary">{errors.email.message}</p>}
            </div>
            <div>
              <label htmlFor="city" className={labelClass}>Ville</label>
              <input id="city" className={`${fieldClass} mt-2`} {...register("city")} />
            </div>
            <div>
              <label htmlFor="date" className={labelClass}>Date souhaitée</label>
              <input id="date" type="date" className={`${fieldClass} mt-2`} {...register("date")} />
            </div>
            <div>
              <label htmlFor="projectType" className={labelClass}>Type de projet *</label>
              <select id="projectType" className={`${fieldClass} mt-2`} {...register("projectType")}>
                <option value="">Sélectionnez —</option>
                {projectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              {errors.projectType && <p className="mt-1 text-xs text-primary">{errors.projectType.message}</p>}
            </div>
            <div>
              <label htmlFor="service" className={labelClass}>Service recherché *</label>
              <select id="service" className={`${fieldClass} mt-2`} {...register("service")}>
                <option value="">Sélectionnez —</option>
                {serviceTypes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              {errors.service && <p className="mt-1 text-xs text-primary">{errors.service.message}</p>}
            </div>
            <div className="md:col-span-2">
              <label htmlFor="message" className={labelClass}>Description du besoin *</label>
              <textarea id="message" rows={5} className={`${fieldClass} mt-2 resize-none`} {...register("message")} />
              {errors.message && <p className="mt-1 text-xs text-primary">{errors.message.message}</p>}
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Plans ou photos (optionnel)</label>
              <label
                htmlFor="file"
                className="mt-2 flex cursor-pointer items-center justify-between gap-3 border border-dashed border-white/20 bg-graphite/40 px-4 py-4 text-sm text-light-steel transition-colors hover:border-primary"
              >
                <span className="inline-flex items-center gap-3">
                  <Upload size={16} className="text-primary" />
                  {fileName || "Choisir un fichier (PDF, JPG, PNG)"}
                </span>
                <span className="text-mono text-[10px] text-steel">MAX 10 MO</span>
                <input
                  id="file"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="hidden"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
                />
              </label>
            </div>

            <div className="md:col-span-2">
              <div className={labelClass}>Méthode de contact préférée</div>
              <div className="mt-3 flex flex-wrap gap-3">
                {[
                  { v: "phone", l: "Téléphone" },
                  { v: "whatsapp", l: "WhatsApp" },
                  { v: "email", l: "Email" },
                ].map((o) => (
                  <label
                    key={o.v}
                    className="flex cursor-pointer items-center gap-2 border border-white/15 px-4 py-2 text-sm text-light-steel has-[:checked]:border-primary has-[:checked]:text-primary"
                  >
                    <input type="radio" value={o.v} {...register("contactMethod")} className="accent-primary" />
                    {o.l}
                  </label>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="flex items-start gap-3 text-sm text-light-steel">
                <input type="checkbox" {...register("consent")} className="mt-1 h-4 w-4 accent-primary" />
                J'accepte que mes informations soient utilisées pour être recontacté au sujet de mon projet.
              </label>
              {errors.consent && <p className="mt-1 text-xs text-primary">{errors.consent.message}</p>}
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-3 rounded-sm bg-primary px-8 py-4 text-sm font-medium uppercase tracking-widest text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-60"
              >
                {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : null}
                {isSubmitting ? "Envoi en cours..." : "Envoyer ma demande"}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
