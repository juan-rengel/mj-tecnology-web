import { serviceImages } from "./brand.ts";
import { formatPricing } from "./services.ts";
import type { CatalogService, ServiceSlug } from "./services.ts";

type ServiceContent = {
  category: string;
  description: string;
  benefits: readonly string[];
  models: readonly { name: string; description: string }[];
  image: string;
};

const copy = {
  "artes-publicitarias": {
    category: "Design para campanhas",
    description:
      "Peças para apresentar uma oferta, divulgar um lançamento ou dar unidade visual a uma campanha.",
    benefits: [
      "Hierarquia visual que destaca a mensagem principal.",
      "Formatos adequados aos canais definidos no briefing.",
      "Consistência entre as peças da campanha.",
    ],
    models: [
      {
        name: "Campanha de lançamento",
        description: "Peça principal com desdobramentos para feed e stories.",
      },
      {
        name: "Vitrine de ofertas",
        description: "Série de artes para apresentar produtos e condições comerciais.",
      },
    ],
  },
  "identidade-visual": {
    category: "Design de marca",
    description:
      "Um sistema visual para aplicar sua marca com consistência, do perfil nas redes aos materiais comerciais.",
    benefits: [
      "Paleta e tipografia orientadas pelo posicionamento da marca.",
      "Elementos que funcionam em diferentes tamanhos.",
      "Diretrizes para manter a comunicação reconhecível.",
    ],
    models: [
      {
        name: "Identidade essencial",
        description: "Direção visual com paleta, tipografia e aplicações iniciais.",
      },
      {
        name: "Sistema de marca",
        description: "Elementos gráficos e regras de aplicação em diferentes pontos de contato.",
      },
    ],
  },
  "edicao-de-videos": {
    category: "Produção audiovisual",
    description:
      "Edição de material gravado para construir uma narrativa clara e dar ritmo à apresentação, à campanha ou ao conteúdo social.",
    benefits: [
      "Montagem orientada pelo roteiro e pela duração desejada.",
      "Adequação ao enquadramento de cada canal.",
      "Ajustes de áudio, cor e legendas conforme o escopo.",
    ],
    models: [
      {
        name: "Vídeo vertical",
        description: "Edição curta com cortes, títulos e legendas para redes sociais.",
      },
      {
        name: "Apresentação de produto",
        description: "Montagem com sequência de demonstração e encerramento comercial.",
      },
    ],
  },
  "cardapio-digital": {
    category: "Experiência para alimentação",
    description:
      "Um cardápio pensado para consulta no celular, com itens, descrições e valores organizados por categoria.",
    benefits: [
      "Consulta rápida em telas pequenas.",
      "Organização dos itens por etapa ou categoria.",
      "Possibilidade de acesso por link ou QR code.",
    ],
    models: [
      {
        name: "Carta de restaurante",
        description: "Categorias, itens em destaque e informações de cada prato.",
      },
      {
        name: "Cardápio de balcão",
        description: "Consulta compacta para cafeterias, lanchonetes e quiosques.",
      },
    ],
  },
  "criacao-de-sites": {
    category: "Desenvolvimento web",
    description:
      "Sites responsivos que apresentam seu negócio, organizam informações e facilitam o primeiro contato com o cliente.",
    benefits: [
      "Estrutura adaptada a celular, tablet e desktop.",
      "Navegação orientada às ações do visitante.",
      "Base técnica para evoluir o site com o negócio.",
    ],
    models: [
      {
        name: "Site institucional",
        description: "Página inicial, apresentação da empresa, serviços e contato.",
      },
      {
        name: "Página de campanha",
        description: "Uma página dedicada a uma oferta, lançamento ou captação de interesse.",
      },
    ],
  },
  "trafego-pago": {
    category: "Mídia digital",
    description:
      "Planejamento de mídia paga com campanhas alinhadas ao objetivo comercial, ao público e ao orçamento disponível.",
    benefits: [
      "Definição prévia de objetivo, canal e público.",
      "Estrutura para acompanhar métricas da campanha.",
      "Ajustes orientados pelos dados disponíveis.",
    ],
    models: [
      {
        name: "Campanha de captação",
        description: "Estrutura de anúncios para gerar interesse em um serviço.",
      },
      {
        name: "Campanha de produto",
        description: "Planejamento de peças e públicos para apresentar uma oferta.",
      },
    ],
  },
  "sistemas-personalizados": {
    category: "Engenharia de software",
    description:
      "Desenvolvimento sob medida para fluxos de trabalho que precisam de uma ferramenta alinhada à operação.",
    benefits: [
      "Mapeamento do fluxo antes do desenvolvimento.",
      "Priorização de funcionalidades por necessidade.",
      "Estrutura preparada para evoluir em etapas.",
    ],
    models: [
      {
        name: "Painel operacional",
        description: "Visão consolidada de atividades, estados e responsáveis.",
      },
      {
        name: "Fluxo interno",
        description: "Interface para registrar, acompanhar e encaminhar solicitações.",
      },
    ],
  },
  nexora: {
    category: "Sistema próprio",
    description:
      "Proposta de sistema para conectar vendas, estoque, caixa e gestão empresarial em um único fluxo de operação.",
    benefits: [],
    models: [],
  },
  "cursos-e-inteligencia-artificial": {
    category: "Produtos digitais",
    description: "Vitrine de cursos e treinamentos em tecnologia e inteligência artificial.",
    benefits: [],
    models: [],
  },
} as const satisfies Record<ServiceSlug, Omit<ServiceContent, "image">>;

export function getServiceContent(slug: ServiceSlug): ServiceContent {
  return { ...copy[slug], image: serviceImages[slug] ?? `/visuals/${slug}.svg` };
}

export function getOfferLabel(service: CatalogService) {
  if (service.slug === "nexora" || service.slug === "cursos-e-inteligencia-artificial") {
    return copy[service.slug].category;
  }

  return formatPricing(service.pricing);
}
