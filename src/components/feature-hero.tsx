import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";
import { getServiceContent } from "../config/service-content";
import type { ServiceSlug } from "../config/services";

type FeatureHeroProps = {
  slug: ServiceSlug;
  title: string;
  label: string;
  description: string;
  children?: ReactNode;
};

export function FeatureHero({ slug, title, label, description, children }: FeatureHeroProps) {
  return (
    <>
      <Link href="/servicos/" className="back-link">
        <ChevronLeft size={18} aria-hidden="true" /> Voltar ao catálogo
      </Link>
      <header className="feature-hero">
        <div className="feature-copy">
          <p className="eyebrow">{label}</p>
          <h1>{title}</h1>
          <p className="feature-description">{description}</p>
          {children}
        </div>
        <figure>
          <Image
            src={getServiceContent(slug).image}
            alt=""
            width={800}
            height={520}
            loading="eager"
          />
          <figcaption>Ilustração conceitual</figcaption>
        </figure>
      </header>
    </>
  );
}
