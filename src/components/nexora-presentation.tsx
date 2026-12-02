import Link from "next/link";
import { getHttpsUrl, getQuoteMessage, getWhatsAppUrl } from "../config/commercial";
import { integrations } from "../config/integrations";
import { services } from "../config/services";
import { ModelPreview } from "./model-preview";
import {
  Boxes,
  ClipboardList,
  LayoutDashboard,
  Receipt,
  ShoppingCart,
  Store,
  Truck,
} from "lucide-react";
import { getServiceContent } from "../config/service-content";
import { FeatureHero } from "./feature-hero";

const modules = [
  {
    name: "Sistema de vendas",
    icon: ShoppingCart,
    description: "Registro e acompanhamento das vendas.",
  },
  { name: "PDV", icon: Store, description: "Fluxo de atendimento no ponto de venda." },
  {
    name: "Produtos e estoque",
    icon: Boxes,
    description: "Organização do catálogo e controle de movimentações.",
  },
  { name: "Caixa", icon: Receipt, description: "Abertura, movimentação e fechamento de caixa." },
  {
    name: "Pedidos",
    icon: ClipboardList,
    description: "Acompanhamento dos pedidos ao longo da operação.",
  },
  {
    name: "Entregas",
    icon: Truck,
    description: "Organização de saídas e acompanhamento das entregas.",
  },
  {
    name: "Gestão empresarial",
    icon: LayoutDashboard,
    description: "Visão consolidada dos processos do negócio.",
  },
] as const;

export function NexoraPresentation() {
  const content = getServiceContent("nexora");
  const service = services.find((entry) => entry.slug === "nexora");
  const presentation = getHttpsUrl(integrations.nexoraPresentationUrl)?.href;
  const whatsapp = service && getWhatsAppUrl(getQuoteMessage(service));

  return (
    <article className="detail-page content-width nexora">
      <FeatureHero
        slug="nexora"
        title="NEXORA"
        label="Projeto próprio"
        description={content.description}
      >
        <p className="product-status">Projeto em apresentação comercial.</p>
        <p className="nexora-signature">Desenvolvido por MJ Tecnology.</p>
        {presentation || whatsapp ? (
          <a className="button button-outline" href={presentation || whatsapp || undefined}>
            {presentation ? "Ver apresentação do NEXORA" : "Conversar sobre o NEXORA"}
          </a>
        ) : (
          <Link className="button button-outline" href="/contato/">
            Conversar sobre o NEXORA
          </Link>
        )}
      </FeatureHero>
      <section
        className="nexora-workflow detail-panel product-section"
        aria-labelledby="workflow-title"
      >
        <div>
          <h2 id="workflow-title">Da venda à gestão</h2>
          <p>
            O fluxo proposto conecta o registro de vendas no PDV à movimentação de estoque e caixa.
            Pedidos e entregas completam a visão operacional para a gestão.
          </p>
        </div>
        <ModelPreview image={content.image} name="Painel conceitual do NEXORA" />
      </section>
      <section aria-labelledby="modules-title" className="product-section">
        <h2 id="modules-title">Módulos previstos</h2>
        <ul className="product-grid">
          {modules.map(({ name, icon: Icon, description }) => (
            <li className="detail-panel" key={name}>
              <Icon size={23} aria-hidden="true" />
              <h3>{name}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
