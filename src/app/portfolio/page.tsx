import Link from "next/link";
import { ModelPreview } from "../../components/model-preview";
import { servicePath } from "../../config/navigation";
import { pageMetadata } from "../../config/seo";
import { getServiceContent } from "../../config/service-content";
import { services } from "../../config/services";

export const metadata = pageMetadata(
  "/portfolio/",
  "Portfólio",
  "Modelos demonstrativos para explorar possíveis escopos de projetos da MJ Tecnology.",
);

export default function PortfolioPage() {
  return (
    <section className="listing-page content-width" aria-labelledby="portfolio-title">
      <header className="listing-heading">
        <h1 id="portfolio-title">Portfólio demonstrativo</h1>
        <p className="feature-description">
          Ilustrações conceituais de possíveis escopos de projeto.
        </p>
      </header>
      <ul className="catalog-grid">
        {services.flatMap((service) => {
          const { image, models } = getServiceContent(service.slug);
          const model = models[0];
          if (!model) return [];

          return [
            <li key={service.slug} id={service.slug} className="portfolio-card detail-panel">
              <ModelPreview image={image} name={model.name} />
              <h2>{model.name}</h2>
              <p>{model.description}</p>
              <Link className="back-link" href={servicePath(service.slug)}>
                {service.name}
              </Link>
            </li>,
          ];
        })}
      </ul>
    </section>
  );
}
