import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { academyProducts, academyProductTypes, affiliateNotice } from "../config/academy";
import type { AcademyProduct } from "../config/academy";
import { getServiceContent } from "../config/service-content";
import { FeatureHero } from "./feature-hero";

export function AcademyProductCard({ product }: { product: AcademyProduct }) {
  const published = product.status === "published";

  return (
    <article className="detail-panel academy-product">
      {published && product.image ? (
        <Image src={product.image} alt="" width={800} height={520} />
      ) : (
        <GraduationCap size={29} aria-hidden="true" />
      )}
      <div>
        <p className="eyebrow">{published ? product.category : "Produto previsto"}</p>
        <h3>{product.name}</h3>
        <p>{academyProductTypes[product.type]}</p>
        {published && (
          <>
            {product.producer && <p>Produção de {product.producer}</p>}
            {product.description && <p>{product.description}</p>}
            {product.price && <p>{product.price}</p>}
            {product.type === "affiliate" && product.affiliateNotice && (
              <p>{product.affiliateNotice}</p>
            )}
            {product.type === "affiliate" && product.affiliateUrl && (
              <a className="button button-outline" href={product.affiliateUrl} rel="sponsored">
                Ver oferta na Kiwify
              </a>
            )}
          </>
        )}
      </div>
    </article>
  );
}

export function AcademyShowcase() {
  return (
    <article className="detail-page content-width academy">
      <FeatureHero
        slug="cursos-e-inteligencia-artificial"
        title="MJ Academy"
        label="Cursos e produtos digitais"
        description={getServiceContent("cursos-e-inteligencia-artificial").description}
      />
      <section className="product-section" aria-labelledby="academy-catalog">
        <h2 id="academy-catalog">Vitrine de cursos</h2>
        <div className="academy-products">
          {academyProducts.map((product) => (
            <AcademyProductCard key={product.name} product={product} />
          ))}
        </div>
        <p className="affiliate-notice">
          {affiliateNotice} O pagamento e a entrega dos produtos serão realizados externamente pela
          Kiwify.
        </p>
      </section>
    </article>
  );
}
