type Pricing =
  | { kind: "startingAt"; cents: number }
  | { kind: "quote" }
  | { kind: "product" }
  | { kind: "affiliate" };

type Service = {
  slug: string;
  name: string;
  pricing: Pricing;
};

export const services = [
  {
    slug: "artes-publicitarias",
    name: "Artes publicitárias",
    pricing: { kind: "startingAt", cents: 3000 },
  },
  {
    slug: "identidade-visual",
    name: "Identidade visual",
    pricing: { kind: "startingAt", cents: 7990 },
  },
  {
    slug: "edicao-de-videos",
    name: "Edição de vídeos",
    pricing: { kind: "startingAt", cents: 5990 },
  },
  {
    slug: "cardapio-digital",
    name: "Cardápio digital",
    pricing: { kind: "startingAt", cents: 14990 },
  },
  {
    slug: "criacao-de-sites",
    name: "Criação de sites",
    pricing: { kind: "startingAt", cents: 49700 },
  },
  { slug: "trafego-pago", name: "Tráfego pago", pricing: { kind: "quote" } },
  { slug: "sistemas-personalizados", name: "Sistemas personalizados", pricing: { kind: "quote" } },
  { slug: "nexora", name: "NEXORA", pricing: { kind: "product" } },
  {
    slug: "cursos-e-inteligencia-artificial",
    name: "Cursos e inteligência artificial",
    pricing: { kind: "affiliate" },
  },
] as const satisfies readonly Service[];

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatPricing(pricing: Pricing): string {
  switch (pricing.kind) {
    case "startingAt":
      return `A partir de ${currency.format(pricing.cents / 100)}`;
    case "quote":
      return "Sob consulta";
    case "product":
      return "Produto próprio";
    case "affiliate":
      return "Produtos afiliados";
  }
}

export type CatalogService = (typeof services)[number];
export type ServiceSlug = CatalogService["slug"];
