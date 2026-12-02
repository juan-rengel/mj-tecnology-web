type IntegrationConfig = {
  whatsappBusiness: string | null;
  social: Record<"instagram" | "facebook" | "tiktok" | "youtube", string | null>;
  kiwifyAffiliateLinks: readonly string[];
  analytics: {
    metaPixelId: string | null;
    googleAnalyticsId: string | null;
  };
  nexoraPresentationUrl: string | null;
};

export const integrations: IntegrationConfig = {
  whatsappBusiness: null,
  social: { instagram: null, facebook: null, tiktok: null, youtube: null },
  kiwifyAffiliateLinks: [],
  analytics: { metaPixelId: null, googleAnalyticsId: null },
  nexoraPresentationUrl: null,
};
