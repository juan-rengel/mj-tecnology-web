import { sistemaIasAffiliateLinks } from "./integrations.ts";

export const academyProductTypes = {
  own: "Produto próprio",
  partner: "Produto de parceiro",
  affiliate: "Produto de afiliado",
} as const;

export const affiliateNotice = "A MJ Tecnology poderá receber comissão pelas indicações.";

export type AcademyProduct = {
  name: string;
  producer: string | null;
  category: string;
  description: string | null;
  image: string | null;
  price: string | null;
  type: keyof typeof academyProductTypes;
  affiliateUrl: string | null;
  checkoutUrl: string | null;
  accessPeriod: string | null;
  status: "planned" | "published";
  affiliateNotice: string | null;
};

export const academyProducts: readonly AcademyProduct[] = [
  {
    name: "Sistema IAs — Domine a Inteligência Artificial",
    producer: "69.240.956 CLEBERSON DA SILVA OLIVEIRA",
    category: "Inteligência artificial",
    description: null,
    image: null,
    price: null,
    type: "affiliate",
    affiliateUrl: sistemaIasAffiliateLinks.sales,
    checkoutUrl: sistemaIasAffiliateLinks.checkout,
    accessPeriod: "1 ano",
    status: "published",
    affiliateNotice,
  },
];
