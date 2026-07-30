import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/config/company";
import { useMobileUi } from "./mobile-ui";

export function WhatsAppButton() {
  const { menuOpen } = useMobileUi();
  if (menuOpen) return null;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Contacter via WhatsApp"
      className="fixed z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 md:bottom-6 md:right-6 md:h-14 md:w-14 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))]"
    >
      <MessageCircle size={22} aria-hidden />
    </a>
  );
}
