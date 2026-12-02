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
  status: "planned" | "published";
  affiliateNotice: string | null;
};

export const academyProducts: readonly AcademyProduct[] = [
  {
    name: "Sistema IAs — Domine a Inteligência Artificial",
    producer: null,
    category: "Inteligência artificial",
    description: null,
    image: null,
    price: null,
    type: "affiliate",
    affiliateUrl: null,
    status: "planned",
    affiliateNotice,
  },
];
