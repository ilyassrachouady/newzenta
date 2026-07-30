import { FileText, Phone } from "lucide-react";
import { company, telUrl } from "@/config/company";
import { useMobileUi } from "./mobile-ui";

/** Compact fixed actions for mobile — Call / Quote */
export function MobileBottomBar() {
  const { menuOpen } = useMobileUi();
  if (menuOpen) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 pt-3 backdrop-blur md:hidden pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <a
          href={telUrl}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-line px-3 text-sm font-semibold text-navy"
          aria-label={`Appeler ${company.phone}`}
        >
          <Phone size={16} aria-hidden />
          Appeler
        </a>
        <a
          href="#contact"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-navy px-3 text-sm font-semibold text-white"
          aria-label="Demander un devis"
        >
          <FileText size={16} aria-hidden />
          Devis
        </a>
      </div>
    </div>
  );
}
