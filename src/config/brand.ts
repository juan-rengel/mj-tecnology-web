import type { ServiceSlug } from "./services.ts";

type LocalImage = { src: `/${string}`; width: number; height: number };

export const officialLogo: (LocalImage & { webp: `/${string}.webp` }) | null = {
  src: "/visuals/premium/logo-mj-tecnology.png",
  webp: "/visuals/premium/logo-mj-tecnology.webp",
  width: 1672,
  height: 941,
};
export const officialFavicon: LocalImage["src"] | null = "/favicon-mj.png";

export const serviceImages: Partial<Record<ServiceSlug, `/${string}.webp`>> = {
  "artes-publicitarias": "/visuals/premium/artes-publicitarias.webp",
  "identidade-visual": "/visuals/premium/identidade-visual.webp",
  "edicao-de-videos": "/visuals/premium/edicao-videos.webp",
  "cardapio-digital": "/visuals/premium/cardapio-digital.webp",
  "criacao-de-sites": "/visuals/premium/criacao-sites.webp",
  "trafego-pago": "/visuals/premium/trafego-pago.webp",
  "sistemas-personalizados": "/visuals/premium/sistemas-personalizados.webp",
  nexora: "/visuals/premium/nexora.webp",
  "cursos-e-inteligencia-artificial": "/visuals/premium/mj-academy.webp",
};

export function getServiceArtwork(slug: ServiceSlug) {
  const fallback = { src: `/visuals/${slug}.svg`, width: 800, height: 520 };
  const src = serviceImages[slug];
  return { primary: src ? { src, width: 1600, height: 900 } : fallback, fallback };
}

export const siteIdentity: {
  origin: string | null;
  socialImage: (LocalImage & { alt: string }) | null;
} = {
  origin: null,
  socialImage: {
    src: "/visuals/premium/compartilhamento.webp",
    width: 1600,
    height: 900,
    alt: "Estação de criação digital com iluminação azul da MJ Tecnology",
  },
};
