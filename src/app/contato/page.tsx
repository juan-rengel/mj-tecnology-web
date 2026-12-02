import Link from "next/link";
import { getWhatsAppUrl } from "../../config/commercial";
import { pageMetadata } from "../../config/seo";

export const metadata = pageMetadata(
  "/contato/",
  "Contato",
  "Atendimento comercial da MJ Tecnology.",
);

export default function ContactPage() {
  const whatsapp = getWhatsAppUrl();

  return (
    <section className="contact-page content-width" aria-labelledby="contact-title">
      <div className="detail-panel">
        <p className="eyebrow">Atendimento</p>
        <h1 id="contact-title">Vamos falar sobre seu projeto.</h1>
        {whatsapp ? (
          <>
            <p>Conte o que você precisa, para quando e quais materiais já tem disponíveis.</p>
            <a className="button button-primary" href={whatsapp}>
              Falar pelo WhatsApp
            </a>
          </>
        ) : (
          <p>
            O canal de atendimento da MJ Tecnology será informado nesta página assim que estiver
            disponível.
          </p>
        )}
        <Link href="/servicos/" className="button button-outline">
          Ver catálogo
        </Link>
      </div>
    </section>
  );
}
