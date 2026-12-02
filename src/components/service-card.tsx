import Link from "next/link";
import { ServiceArtwork } from "./service-artwork";
import { ArrowUpRight } from "lucide-react";
import { getOfferLabel, getServiceContent } from "../config/service-content";
import { servicePath } from "../config/navigation";
import type { CatalogService } from "../config/services";

type ServiceCardProps = {
  service: CatalogService;
  active?: boolean;
  priority?: boolean;
  heading?: "h2" | "h3";
  onSelect?: () => void;
};

export function ServiceCard({
  service,
  active = true,
  priority = false,
  heading: Heading = "h3",
  onSelect,
}: ServiceCardProps) {
  const { category } = getServiceContent(service.slug);
  const offer = getOfferLabel(service);
  const art = (
    <div className="service-card-art">
      <ServiceArtwork slug={service.slug} priority={priority} />
    </div>
  );
  const details = (
    <div className="service-card-body">
      <p className="card-category">{category}</p>
      <Heading className="card-heading">{service.name}</Heading>
      {category !== offer && <p className="card-price">{offer}</p>}
      <span className="card-action">
        Ver detalhes <ArrowUpRight size={16} aria-hidden="true" />
      </span>
    </div>
  );

  if (active || !onSelect) {
    return (
      <Link
        draggable={false}
        className="service-card"
        href={servicePath(service.slug)}
        tabIndex={active ? undefined : -1}
      >
        {art}
        {details}
      </Link>
    );
  }

  return (
    <article className="service-card">
      {art}
      {details}
      <button
        type="button"
        className="slide-select"
        tabIndex={-1}
        aria-label={`Selecionar ${service.name}`}
        onClick={onSelect}
      />
    </article>
  );
}
