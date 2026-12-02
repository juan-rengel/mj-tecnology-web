import { Check } from "lucide-react";
import Link from "next/link";
import { getOfferLabel, getServiceContent } from "../config/service-content";
import type { CatalogService } from "../config/services";
import { FeatureHero } from "./feature-hero";

export function ServiceDetails({ service }: { service: CatalogService }) {
  const { category, description, benefits, models } = getServiceContent(service.slug);

  return (
    <article className="detail-page content-width">
      <FeatureHero
        slug={service.slug}
        title={service.name}
        label={category}
        description={description}
      >
        <p className="feature-price">{getOfferLabel(service)}</p>
        <Link className="button button-primary" href="/contato/">
          Consultar orçamento
        </Link>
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
        </section>
      </div>
      <section className="detail-panel quote-panel" aria-labelledby="quote-title">
        <div>
          <h2 id="quote-title">Como funciona o orçamento</h2>
          <p>
            Informe o objetivo, o prazo desejado e os materiais disponíveis. O valor e os
            entregáveis são definidos após a avaliação do escopo.
          </p>
        </div>
        <Link className="button button-outline" href="/contato/">
          Atendimento
        </Link>
      </section>
    </article>
  );
}
