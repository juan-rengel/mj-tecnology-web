import Link from "next/link";
import { businessIdentity } from "../../config/business";
import { pageMetadata } from "../../config/seo";

export const metadata = pageMetadata(
  "/informacoes-comerciais/",
  "Informações comerciais",
  "Orçamentos, modelos conceituais e produtos digitais da MJ Tecnology.",
  { index: false },
);

export default function CommercialInformationPage() {
  return (
    <article className="listing-page content-width policy-page">
      <header className="listing-heading">
        <h1>Informações comerciais</h1>
        <p className="eyebrow">Versão em revisão</p>
      </header>
      <section className="detail-panel">
        <h2>Serviços e orçamentos</h2>
        <p>
          O <Link href="/servicos/">catálogo</Link> indica quais serviços têm preço inicial e quais
          dependem de consulta. O orçamento define escopo, valor, prazo e entregáveis após a
          avaliação da solicitação.
        </p>
      </section>
      <section className="detail-panel">
        <h2>Portfólio e produtos</h2>
        <p>
          O <Link href="/portfolio/">portfólio</Link> contém exemplos conceituais. O NEXORA é um
          projeto próprio. A MJ Academy identifica a origem dos produtos digitais e sinaliza ofertas
          de afiliados, pelas quais a MJ Tecnology pode receber comissão.
        </p>
      </section>
      <section className="detail-panel">
        <h2>Identificação e atendimento</h2>
        <p>
          {businessIdentity.brand} é a marca sob responsabilidade de {businessIdentity.responsible}.
        </p>
        <p>
          {businessIdentity.serviceModel}, em {businessIdentity.location}.
        </p>
        <p>
          {businessIdentity.serviceAvailability} {businessIdentity.premises}
        </p>
        <p>
          Consulte os canais oficiais na página de <Link href="/contato/">contato</Link>.
        </p>
      </section>
    </article>
  );
}
