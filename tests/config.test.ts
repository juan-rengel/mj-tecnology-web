import assert from "node:assert/strict";
import test from "node:test";
import { integrations, sistemaIasAffiliateLinks } from "../src/config/integrations.ts";
import { navigation, servicePath } from "../src/config/navigation.ts";
import { formatPricing, services } from "../src/config/services.ts";

test("o catálogo possui nove rotas válidas e únicas", () => {
  assert.equal(services.length, 9);
  const paths = services.map(({ slug }) => servicePath(slug));
  assert.equal(new Set(paths).size, paths.length);
  for (const path of paths) assert.match(path, /^\/servicos\/[a-z0-9]+(?:-[a-z0-9]+)*\/$/);
  assert.ok(navigation.some(({ href }) => href === "/servicos/"));
});

test("os preços iniciais e os tipos de oferta seguem o catálogo comercial", () => {
  assert.deepEqual(
    services.map(({ slug, pricing }) => [slug, formatPricing(pricing).replaceAll("\u00a0", " ")]),
    [
      ["artes-publicitarias", "A partir de R$ 30,00"],
      ["identidade-visual", "A partir de R$ 79,90"],
      ["edicao-de-videos", "A partir de R$ 59,90"],
      ["cardapio-digital", "A partir de R$ 149,90"],
      ["criacao-de-sites", "A partir de R$ 497,00"],
      ["trafego-pago", "Sob consulta"],
      ["sistemas-personalizados", "Sob consulta"],
      ["nexora", "Produto próprio"],
      ["cursos-e-inteligencia-artificial", "Produtos afiliados"],
    ],
  );
});

test("somente os canais oficiais e links de afiliado aprovados estão configurados", () => {
  assert.deepEqual(integrations, {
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
  });
});
