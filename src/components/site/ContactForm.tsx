import { zodResolver } from "@hookform/resolvers/zod";
import { ExternalLink, FileImage, Loader2, Mail, MessageCircle, Phone, Upload } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { company } from "@/config/company";
import { AnimatedHeading, SectionLabel } from "./SectionHeading";

const projectTypes = [
  "Charpente métallique",
  "Chaudronnerie industrielle",
  "Tuyauterie industrielle",
  "Autre / à préciser",
] as const;

const schema = z.object({
  name: z.string().min(2, "Indiquez votre nom"),
  company: z.string().optional(),
  phone: z.string().min(8, "Indiquez un téléphone valide"),
  email: z.string().email("Indiquez un email valide"),
  projectType: z.string().min(1, "Sélectionnez un type de projet"),
  location: z.string().min(2, "Indiquez la localisation"),
  dimensions: z.string().optional(),
  date: z.string().optional(),
  message: z.string().min(10, "Décrivez brièvement votre besoin"),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Merci d'accepter d'être recontacté" }),
  }),
  website: z.string().max(0).optional(),
});

type FormValues = z.infer<typeof schema>;

function buildDraft(data: FormValues, fileName: string) {
  return [
    `Demande de devis — ${company.name}`,
    "",
    `Nom : ${data.name}`,
    data.company ? `Société : ${data.company}` : null,
    `Téléphone : ${data.phone}`,
    `Email : ${data.email}`,
    `Type de projet : ${data.projectType}`,
    `Localisation : ${data.location}`,
    data.dimensions ? `Dimensions : ${data.dimensions}` : null,
    data.date ? `Date souhaitée : ${data.date}` : null,
    fileName ? `Fichier sélectionné : ${fileName} (à joindre manuellement)` : null,
    "",
    "Description :",
    data.message,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

const fieldClass =
  "min-h-12 w-full rounded-md border border-line bg-white px-3.5 py-3 text-base text-ink outline-none transition-colors placeholder:text-muted-ink/50 focus:border-steel-blue focus:ring-2 focus:ring-steel-blue/15";
const labelClass = "text-sm font-semibold text-navy";

export function ContactForm() {
  const [fileName, setFileName] = useState("");
  const [draft, setDraft] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      company: "",
      phone: "",
      email: "",
      projectType: "",
      location: "",
      dimensions: "",
      date: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    if (data.website) return;
    setDraft(buildDraft(data, fileName));
  };

  const mailUrl = `mailto:${company.email}`;
  const whatsappUrl = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
    `Bonjour ${company.name}, je souhaite obtenir des informations sur un projet.`,
  )}`;
  const mailtoHref = draft
    ? `mailto:${company.email}?subject=${encodeURIComponent(`Demande de devis — ${company.name}`)}&body=${encodeURIComponent(draft)}`
    : mailUrl;
  const waHref = draft
    ? `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(draft)}`
    : whatsappUrl;

  return (
    <section id="contact" className="bg-surface py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <SectionLabel number="08">Contact</SectionLabel>
          <AnimatedHeading className="mt-5 sm:mt-6">
            Demandez l&apos;étude de votre projet
          </AnimatedHeading>
          <p className="mt-4 text-[1.05rem] leading-[1.7] text-muted-ink sm:mt-5 md:text-[1.125rem]">
            Remplissez le formulaire. Votre message sera préparé pour envoi par email ou
            WhatsApp — aucun envoi automatique n&apos;est effectué depuis le site.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-6 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
          {draft ? (
            <div className="rounded-2xl border border-line bg-white p-5 sm:p-7 md:p-10" role="status">
              <h3 className="font-display text-xl font-semibold text-navy sm:text-2xl">
                Message prêt à envoyer
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-ink md:text-base">
                Choisissez le canal pour transmettre votre demande. Si un fichier a été
                sélectionné, joignez-le manuellement dans l&apos;email ou WhatsApp.
              </p>
              <pre className="mt-6 max-h-64 overflow-auto rounded-lg bg-surface p-4 text-xs leading-relaxed break-words whitespace-pre-wrap text-ink">
                {draft}
              </pre>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-navy px-5 text-sm font-semibold text-white hover:bg-deep"
                >
                  <Mail size={16} aria-hidden />
                  Ouvrir l&apos;email
                  <ExternalLink size={14} aria-hidden />
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 text-sm font-semibold text-white hover:bg-[#1ebe57]"
                >
                  <MessageCircle size={16} aria-hidden />
                  Envoyer via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setDraft(null)}
                  className="inline-flex min-h-12 items-center justify-center rounded-md border border-line px-5 text-sm font-semibold text-navy hover:bg-surface"
                >
                  Modifier la demande
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="grid gap-5 rounded-2xl border border-line bg-white p-5 sm:p-7 md:grid-cols-2 md:p-9"
              noValidate
            >
              <input
                type="text"
                autoComplete="off"
                tabIndex={-1}
                aria-hidden
                {...register("website")}
                className="hidden"
              />

              <div>
                <label htmlFor="name" className={labelClass}>
                  Nom complet *
                </label>
                <input id="name" autoComplete="name" className={`${fieldClass} mt-2`} {...register("name")} />
                {errors.name && (
                  <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="company" className={labelClass}>
                  Société (optionnel)
                </label>
                <input id="company" autoComplete="organization" className={`${fieldClass} mt-2`} {...register("company")} />
              </div>
              <div>
                <label htmlFor="phone" className={labelClass}>
                  Téléphone *
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  className={`${fieldClass} mt-2`}
                  {...register("phone")}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email *
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  className={`${fieldClass} mt-2`}
                  {...register("email")}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="projectType" className={labelClass}>
                  Type de projet *
                </label>
                <select
                  id="projectType"
                  className={`${fieldClass} mt-2`}
                  {...register("projectType")}
                >
                  <option value="">Sélectionnez —</option>
                  {projectTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                {errors.projectType && (
                  <p className="mt-1 text-xs text-destructive">{errors.projectType.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="location" className={labelClass}>
                  Localisation du projet *
                </label>
                <input
                  id="location"
                  className={`${fieldClass} mt-2`}
                  {...register("location")}
                />
                {errors.location && (
                  <p className="mt-1 text-xs text-destructive">{errors.location.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="dimensions" className={labelClass}>
                  Dimensions approximatives (optionnel)
                </label>
                <input
                  id="dimensions"
                  className={`${fieldClass} mt-2`}
                  placeholder="Ex. longueur, largeur, hauteur"
                  {...register("dimensions")}
                />
              </div>
              <div>
                <label htmlFor="date" className={labelClass}>
                  Date souhaitée (optionnel)
                </label>
                <input
                  id="date"
                  type="date"
                  className={`${fieldClass} mt-2`}
                  {...register("date")}
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="message" className={labelClass}>
                  Description *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className={`${fieldClass} mt-2 resize-none`}
                  {...register("message")}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>Upload de plans ou photos (optionnel)</label>
                <label
                  htmlFor="file"
                  className="mt-2 flex min-h-14 cursor-pointer flex-col gap-2 rounded-md border border-dashed border-line bg-surface px-4 py-4 text-[0.95rem] text-muted-ink transition-colors hover:border-steel-blue sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                >
                  <span className="inline-flex min-w-0 items-center gap-3">
                    <Upload size={16} className="shrink-0 text-steel-blue" />
                    <span className="truncate">{fileName || "Choisir un fichier (PDF, JPG, PNG)"}</span>
                  </span>
                  <span className="text-eyebrow shrink-0 text-[10px]">Max 10 Mo</span>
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
                <label className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-muted-ink">
                  <input
                    type="checkbox"
                    {...register("consent")}
                    className="mt-1 h-4 w-4 accent-steel-blue"
                  />
                  J&apos;accepte que mes informations soient utilisées pour être recontacté
                  au sujet de mon projet.
                </label>
                {errors.consent && (
                  <p className="mt-1 text-xs text-destructive">{errors.consent.message}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-md bg-navy px-8 text-sm font-semibold text-white transition-colors hover:bg-deep disabled:opacity-60 sm:w-auto"
                >
                  {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : null}
                  {isSubmitting ? "Préparation..." : "Envoyer ma demande"}
                </button>
              </div>
            </form>
          )}

          <aside className="rounded-2xl border border-line bg-white p-5 sm:p-6 lg:sticky lg:top-28">
            <p className="text-eyebrow text-steel-blue">Coordonnées</p>
            <p className="mt-3 font-display text-lg font-semibold text-navy">
              {company.contactName}
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`tel:${company.phoneRaw}`}
                  className="inline-flex min-h-10 items-center gap-2.5 text-[0.95rem] font-medium text-navy transition-colors hover:text-steel-blue"
                >
                  <Phone size={16} className="shrink-0 text-steel-blue" aria-hidden />
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={mailUrl}
                  className="inline-flex min-h-10 items-start gap-2.5 break-all text-[0.95rem] text-muted-ink transition-colors hover:text-steel-blue"
                >
                  <Mail size={16} className="mt-0.5 shrink-0 text-steel-blue" aria-hidden />
                  {company.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 border-t border-line pt-6">
              <p className="text-sm font-semibold text-navy">Types de demandes acceptées</p>
              <ul className="mt-3 space-y-2 text-[0.95rem] leading-relaxed text-muted-ink">
                <li className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-steel-blue" aria-hidden />
                  Charpente métallique
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-steel-blue" aria-hidden />
                  Chaudronnerie industrielle
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-steel-blue" aria-hidden />
                  Tuyauterie industrielle
                </li>
              </ul>
            </div>

            <div className="mt-6 flex gap-3 rounded-xl bg-mist p-4">
              <FileImage size={18} className="mt-0.5 shrink-0 text-steel-blue" aria-hidden />
              <p className="text-[0.9rem] leading-relaxed text-muted-ink">
                Les plans et photos peuvent être joints à votre demande pour faciliter
                l&apos;étude.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
