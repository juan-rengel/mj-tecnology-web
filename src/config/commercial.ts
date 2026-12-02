import { integrations } from "./integrations.ts";
import type { CatalogService, ServiceSlug } from "./services.ts";

const quoteBriefs = {
  "artes-publicitarias":
    "Posso enviar o objetivo da campanha, os formatos e a quantidade de peças.",
  "identidade-visual":
    "Posso explicar o posicionamento da marca, o público e as aplicações necessárias.",
  "edicao-de-videos": "Posso informar a duração desejada, o formato e o material bruto disponível.",
  "cardapio-digital":
    "Posso compartilhar as categorias, o volume de itens e o formato de acesso desejado.",
  "criacao-de-sites":
    "Posso descrever o objetivo do site, as páginas previstas e os materiais disponíveis.",
  "trafego-pago":
    "Posso informar a meta da campanha, os canais de interesse e a verba de mídia prevista.",
  "sistemas-personalizados":
    "Posso descrever o fluxo de trabalho, os usuários e as integrações necessárias.",
  nexora: "Gostaria de entender a proposta e conversar sobre as necessidades da minha operação.",
  "cursos-e-inteligencia-artificial":
    "Gostaria de saber mais sobre o catálogo e a disponibilidade dos produtos digitais.",
} satisfies Record<ServiceSlug, string>;

export function getQuoteMessage(service: CatalogService) {
  const opening =
    service.pricing.kind === "product" || service.pricing.kind === "affiliate"
      ? `Olá, MJ Tecnology! Tenho interesse em ${service.name}.`
      : `Olá, MJ Tecnology! Gostaria de solicitar um orçamento para ${service.name}.`;

  return `${opening} ${quoteBriefs[service.slug]}`;
}

export function getHttpsUrl(value: string | null): URL | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password && !url.port ? url : null;
  } catch {
    return null;
  }
}

export function getWhatsAppUrl(
  message?: string,
  configuredUrl: string | null = integrations.whatsappBusiness,
) {
  const url = getHttpsUrl(configuredUrl);
  if (!url) return null;

  const number =
    url.hostname === "wa.me"
      ? url.pathname.slice(1).replace(/\/$/, "")
      : url.hostname === "api.whatsapp.com" && url.pathname === "/send"
        ? url.searchParams.get("phone")
        : null;
  if (!number || !/^[1-9][0-9]{7,14}$/.test(number)) return null;

  const destination = new URL(`https://wa.me/${number}`);
  if (message) destination.searchParams.set("text", message);
  return destination.href;
}

const socialProfiles = {
  instagram: { label: "Instagram", domain: "instagram.com" },
  facebook: { label: "Facebook", domain: "facebook.com" },
  tiktok: { label: "TikTok", domain: "tiktok.com" },
  youtube: { label: "YouTube", domain: "youtube.com" },
};

export function getSocialLinks(config = integrations.social) {
  return (Object.keys(socialProfiles) as (keyof typeof socialProfiles)[]).flatMap((key) => {
    const { domain, label } = socialProfiles[key];
    const url = getHttpsUrl(config[key]);
    if (!url || (url.hostname !== domain && url.hostname !== `www.${domain}`)) return [];
    return [{ label, href: url.href }];
  });
}

export function getKiwifyAffiliateUrl(
  value: string | null,
  approvedLinks: readonly string[] = integrations.kiwifyAffiliateLinks,
) {
  if (!value || !approvedLinks.includes(value)) return null;
  const url = getHttpsUrl(value);
  if (!url || !["kiwify.app", "pay.kiwify.com.br"].includes(url.hostname) || url.pathname === "/") {
    return null;
  }
  const identifiers = url.searchParams.getAll("afid");
  return identifiers.length === 1 && identifiers[0].trim() ? value : null;
}
