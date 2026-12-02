import Image from "next/image";
import { ChevronDown, GraduationCap } from "lucide-react";
import { academyProducts, academyProductTypes, affiliateNotice } from "../config/academy";
import type { AcademyProduct } from "../config/academy";
import { getKiwifyAffiliateUrl } from "../config/commercial";
import { getServiceContent } from "../config/service-content";
import { FeatureHero } from "./feature-hero";

export function AcademyProductCard({ product }: { product: AcademyProduct }) {
  const published = product.status === "published";
  const affiliate = published && product.type === "affiliate";
  const salesUrl = affiliate ? getKiwifyAffiliateUrl(product.affiliateUrl) : null;
  const checkoutUrl = affiliate ? getKiwifyAffiliateUrl(product.checkoutUrl) : null;

  return (
    <details className="detail-panel academy-product">
      <summary>
        <GraduationCap size={26} aria-hidden="true" />
        <span>
          <span className="eyebrow">{published ? product.category : "Produto previsto"}</span>
          <strong className="academy-product-title">{product.name}</strong>
          <span className="academy-origin">
            {product.type === "own"
              ? academyProductTypes.own
              : `Produto de terceiros · ${academyProductTypes[product.type]}`}
          </span>
        </span>
        <ChevronDown className="academy-chevron" size={21} aria-hidden="true" />
      </summary>
      <div className="academy-expanded">
        {published && product.image && (
          <Image src={product.image} alt="" width={800} height={520} />
        )}
        <p>{product.category}</p>
        {published ? (
          <>
            {product.producer && <p>Produção de {product.producer}</p>}
            {product.accessPeriod && <p>{`Acesso ao treinamento por ${product.accessPeriod}.`}</p>}
            {product.description && <p>{product.description}</p>}
            {product.price && <p>{product.price}</p>}
            {product.type === "affiliate" && <p>{product.affiliateNotice ?? affiliateNotice}</p>}
            {(salesUrl || checkoutUrl) && (
              <div className="academy-offer-links">
                {salesUrl && (
                  <a
                    className="button button-outline"
                    href={salesUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                  >
                    Conhecer o treinamento
                  </a>
                )}
                {checkoutUrl && (
                  <a
                    className="button button-primary"
                    href={checkoutUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                  >
                    Comprar agora
                  </a>
                )}
              </div>
            )}
          </>
        ) : (
          <p>Os detalhes da oferta serão publicados após confirmação.</p>
        )}
      </div>
    </details>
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
          {affiliateNotice} Para as ofertas com link de afiliado, o pagamento e a entrega serão
          realizados externamente pela Kiwify.
        </p>
      </section>
    </article>
  );
}
