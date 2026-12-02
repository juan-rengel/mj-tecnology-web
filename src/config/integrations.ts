type IntegrationConfig = {
  whatsappBusiness: string | null;
  commercialEmail: string | null;
  social: Record<"instagram" | "facebook" | "tiktok" | "youtube", string | null>;
  kiwifyAffiliateLinks: readonly string[];
  analytics: {
    metaPixelId: string | null;
    googleAnalyticsId: string | null;
  };
  nexoraPresentationUrl: string | null;
};

export const sistemaIasAffiliateLinks = {
  sales: "https://kiwify.app/TgbXrBR?afid=p10zp7Y3",
  checkout: "https://pay.kiwify.com.br/bHG6tIG?afid=p10zp7Y3",
} as const;

export const integrations: IntegrationConfig = {
  whatsappBusiness: "https://wa.me/5592984827714",
  commercialEmail: null,
  social: {
    instagram: "https://www.instagram.com/mjtecnology.oficial/",
    facebook: "https://www.facebook.com/profile.php?id=61597172218022",
    tiktok: null,
    youtube: null,
  },
  kiwifyAffiliateLinks: Object.values(sistemaIasAffiliateLinks),
  analytics: { metaPixelId: null, googleAnalyticsId: null },
  nexoraPresentationUrl: null,
};
