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
  return (
    <article className="detail-page content-width nexora">
      <FeatureHero
        slug="nexora"
        title="NEXORA"
        label="Projeto próprio"
        description={getServiceContent("nexora").description}
      >
        <p className="product-status">Projeto em apresentação comercial.</p>
        <p className="nexora-signature">Desenvolvido por MJ Tecnology.</p>
      </FeatureHero>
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
