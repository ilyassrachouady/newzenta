import { company, mailUrl, telUrl } from "@/config/company";
import { navigation } from "@/data/navigation";
import { services } from "@/data/services";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-14 sm:gap-12 sm:px-6 sm:py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-10 lg:py-20">
        <div className="lg:col-span-1">
          <Logo tone="dark" />
          <p className="mt-5 max-w-xs text-[0.95rem] leading-[1.65] text-white/65">
            {company.descriptionShort}
          </p>
          <a
            href="#contact"
            className="mt-6 inline-flex min-h-11 items-center rounded-md bg-white px-4 text-sm font-semibold text-navy transition-colors hover:bg-soft-blue md:hidden"
          >
            Demander un devis
          </a>
        </div>

        <div>
          <h3 className="text-eyebrow text-white/45">Contact</h3>
          <ul className="mt-4 space-y-1 text-[0.95rem] text-white/80">
            <li className="py-2 font-medium text-white">{company.contactName}</li>
            <li>
              <a href={telUrl} className="inline-flex min-h-11 items-center hover:text-white">
                {company.phone}
              </a>
            </li>
            <li>
              <a
                href={mailUrl}
                className="inline-flex min-h-11 items-center break-all hover:text-white"
              >
                {company.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-eyebrow text-white/45">Navigation</h3>
          <ul className="mt-4 space-y-0.5">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-[0.95rem] text-white/80 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-eyebrow text-white/45">Activités</h3>
          <ul className="mt-4 space-y-0.5">
            {services.map((service) => (
              <li key={service.id}>
                <a
                  href="#activites"
                  className="inline-flex min-h-11 items-center text-[0.95rem] text-white/80 transition-colors hover:text-white"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-4 py-5 text-[0.8rem] text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
          <p>
            © {year} {company.name}. Tous droits réservés.
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <a href="#" className="inline-flex min-h-10 items-center hover:text-white/70">
              Mentions légales
            </a>
            <a href="#" className="inline-flex min-h-10 items-center hover:text-white/70">
              Confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
