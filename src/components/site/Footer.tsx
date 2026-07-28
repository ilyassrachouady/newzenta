import { company, mailUrl, telUrl, whatsappUrl } from "@/config/company";
import { navigation } from "@/data/navigation";
import { services } from "@/data/services";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-industrial pt-20 pb-10">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-10">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-sm text-light-steel/80">
            {company.descriptionShort} Étude, fabrication et installation
            pour des projets industriels et professionnels.
          </p>
        </div>
        <div>
          <h4 className="text-mono text-[10px] text-primary">Services</h4>
          <ul className="mt-5 space-y-3 text-sm text-light-steel">
            {services.map((s) => (
              <li key={s.id}><a href="#services" className="hover:text-primary">{s.title}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-mono text-[10px] text-primary">Navigation</h4>
          <ul className="mt-5 space-y-3 text-sm text-light-steel">
            {navigation.map((n) => (
              <li key={n.href}><a href={n.href} className="hover:text-primary">{n.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-mono text-[10px] text-primary">Contact</h4>
          <ul className="mt-5 space-y-3 text-sm text-light-steel">
            <li>{company.contactName}</li>
            <li><a href={telUrl} className="hover:text-primary">{company.phone}</a></li>
            <li><a href={mailUrl} className="hover:text-primary">{company.email}</a></li>
            <li><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary">WhatsApp</a></li>
            <li className="text-steel">{company.country}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-[1400px] flex-col gap-4 border-t border-white/10 px-6 pt-8 text-mono text-[10px] text-steel md:flex-row md:items-center md:justify-between lg:px-10">
        <div>© {year} {company.name} — {company.tagline}. Tous droits réservés.</div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-primary">Mentions légales</a>
          <a href="#" className="hover:text-primary">Politique de confidentialité</a>
        </div>
      </div>
    </footer>
  );
}
