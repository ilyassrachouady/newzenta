import { company } from "@/config/company";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#accueil" className="group inline-flex items-center gap-3" aria-label={`${company.name} — accueil`}>
      <svg width="34" height="34" viewBox="0 0 40 40" fill="none" className="text-primary">
        <rect x="1" y="1" width="38" height="38" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 10 L31 10 L9 30 L31 30" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="miter" fill="none" />
        <circle cx="9" cy="10" r="1.6" fill="currentColor" />
        <circle cx="31" cy="30" r="1.6" fill="currentColor" />
      </svg>
      <div className="leading-none">
        <div className="font-display text-lg font-semibold tracking-tight text-offwhite">
          {company.name}
        </div>
        {!compact && (
          <div className="text-mono mt-1 text-[9px] text-steel">
            {company.tagline}
          </div>
        )}
      </div>
    </a>
  );
}
