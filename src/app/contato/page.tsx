import type { Metadata } from "next";
import Link from "next/link";
import { integrations } from "../../config/integrations";

export const metadata: Metadata = { title: "Contato" };

export default function ContactPage() {
  return (
    <section className="contact-page content-width" aria-labelledby="contact-title">
      <div className="detail-panel">
        <p className="eyebrow">Atendimento</p>
        <h1 id="contact-title">Vamos falar sobre seu projeto.</h1>
        {integrations.whatsappBusiness ? (
          <>
            <p>Conte o que você precisa, para quando e quais materiais já tem disponíveis.</p>
            <a className="button button-primary" href={integrations.whatsappBusiness}>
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
