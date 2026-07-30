import { company } from "@/config/company";

export function Logo({
  compact = false,
  tone = "light",
}: {
  compact?: boolean;
  tone?: "light" | "dark";
}) {
  const text = tone === "dark" ? "text-white" : "text-navy";
  const sub = tone === "dark" ? "text-white/55" : "text-muted-ink";

  return (
    <a
      href="#accueil"
      className="group inline-flex items-center gap-3.5 sm:gap-4"
      aria-label={`${company.name} — accueil`}
    >
      <svg
        width="46"
        height="46"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden
        className="h-11 w-11 sm:h-[46px] sm:w-[46px]"
      >
        <rect x="1" y="1" width="38" height="38" stroke="#2485B8" strokeWidth="1.5" />
        <path
          d="M9 10 L31 10 L9 30 L31 30"
          stroke="#F28C28"
          strokeWidth="2.2"
          strokeLinejoin="miter"
          fill="none"
        />
        <circle cx="9" cy="10" r="1.6" fill="#2485B8" />
        <circle cx="31" cy="30" r="1.6" fill="#2485B8" />
      </svg>
      <div className="leading-none">
        <div className={`font-display text-[1.35rem] font-bold tracking-tight sm:text-[1.45rem] ${text}`}>
          {company.name}
        </div>
        {!compact && (
          <div className={`text-eyebrow mt-1.5 text-[10px] ${sub}`}>
            {company.tagline}
          </div>
        )}
      </div>
    </a>
  );
}
