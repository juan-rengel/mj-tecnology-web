import Link from "next/link";
import { SocialProfileLink } from "../../components/social-profile-link";
import { getSocialLinks, getWhatsAppUrl } from "../../config/commercial";
import { pageMetadata } from "../../config/seo";

export const metadata = pageMetadata(
  "/contato/",
  "Contato",
  "Atendimento comercial da MJ Tecnology.",
);

export default function ContactPage() {
  const whatsapp = getWhatsAppUrl();
  const profiles = getSocialLinks();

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
        {profiles.map((profile) => (
          <SocialProfileLink key={profile.label} {...profile} className="button button-outline" />
        ))}
        <Link href="/servicos/" className="button button-outline">
          Ver catálogo
        </Link>
      </div>
    </section>
  );
}
