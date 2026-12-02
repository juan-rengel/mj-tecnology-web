import { Check } from "lucide-react";
import Link from "next/link";
import { getOfferLabel, getServiceContent } from "../config/service-content";
import type { CatalogService } from "../config/services";
import { getQuoteMessage, getWhatsAppUrl } from "../config/commercial";
import { FeatureHero } from "./feature-hero";

export function ServiceDetails({ service }: { service: CatalogService }) {
  const { category, description, benefits, models } = getServiceContent(service.slug);

  const message = getQuoteMessage(service);
  const whatsapp = getWhatsAppUrl(message);
  const quoteHref = whatsapp ?? "/contato/";

  return (
    <article className="detail-page content-width">
      <FeatureHero
        slug={service.slug}
        title={service.name}
        label={category}
        description={description}
      >
        <p className="feature-price">{getOfferLabel(service)}</p>
        {whatsapp ? (
          <a className="button button-primary" href={whatsapp}>
            Consultar orçamento
          </a>
        ) : (
          <Link className="button button-primary" href={quoteHref}>
            Consultar orçamento
          </Link>
        )}
      </FeatureHero>
      <div className="detail-columns">
        <section className="detail-panel" aria-labelledby="benefits-title">
          <h2 id="benefits-title">Benefícios</h2>
          <ul className="benefit-list">
            {benefits.map((benefit) => (
              <li key={benefit}>
                <Check size={19} aria-hidden="true" />
                {benefit}
              </li>
            ))}
          </ul>
        </section>
        <section className="detail-panel" aria-labelledby="models-title">
          <h2 id="models-title">Modelos ilustrativos</h2>
          <p className="panel-note">Exemplos conceituais de escopo.</p>
          <ul className="model-list">
            {models.map(({ name, description }) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
          <Link className="back-link portfolio-link" href={`/portfolio/#${service.slug}`}>
            Ver no portfólio
          </Link>
        </section>
      </div>
      <section className="detail-panel quote-panel" aria-labelledby="quote-title">
        <div>
          <h2 id="quote-title">Como funciona o orçamento</h2>
          <p>
            Informe o objetivo, o prazo desejado e os materiais disponíveis. O valor e os
            entregáveis são definidos após a avaliação do escopo.
          </p>
          <details className="quote-message">
            <summary>Mensagem sugerida para orçamento</summary>
            <p>{message}</p>
          </details>
        </div>
        {whatsapp ? (
          <a className="button button-outline" href={whatsapp}>
            Atendimento pelo WhatsApp
          </a>
        ) : (
          <Link className="button button-outline" href={quoteHref}>
            Atendimento
          </Link>
        )}
      </section>
    </article>
  );
}
