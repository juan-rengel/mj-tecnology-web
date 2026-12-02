import { pageMetadata } from "../../config/seo";
import { ServiceCard } from "../../components/service-card";
import { services } from "../../config/services";

export const metadata = pageMetadata(
  "/servicos/",
  "Catálogo",
  "Explore os serviços, produtos próprios e cursos da MJ Tecnology.",
);

export default function ServicesPage() {
  return (
    <section className="listing-page content-width" aria-labelledby="catalog-title">
      <div className="listing-heading">
        <p className="eyebrow">Serviços e produtos</p>
        <h1 id="catalog-title">Catálogo</h1>
      </div>
      <ul className="catalog-grid">
        {services.map((service) => (
          <li key={service.slug}>
            <ServiceCard service={service} heading="h2" />
          </li>
        ))}
      </ul>
    </section>
  );
}
