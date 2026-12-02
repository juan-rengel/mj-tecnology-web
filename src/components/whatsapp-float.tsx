import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "../config/commercial";

export function WhatsAppFloat() {
  const href = getWhatsAppUrl("Olá, MJ Tecnology! Gostaria de conversar sobre um projeto.");
  if (!href) return null;

  return (
    <a className="whatsapp-float button" href={href}>
      <MessageCircle size={21} aria-hidden="true" />
      WhatsApp
    </a>
  );
}
