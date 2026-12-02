import assert from "node:assert/strict";
import test from "node:test";
import {
  getServiceArtwork,
  officialLogo,
  serviceImages,
  siteIdentity,
} from "../src/config/brand.ts";
import { academyProducts } from "../src/config/academy.ts";
import {
  getKiwifyAffiliateUrl,
  getQuoteMessage,
  getSocialLinks,
  getWhatsAppUrl,
} from "../src/config/commercial.ts";
import { getServiceContent } from "../src/config/service-content.ts";
import { services } from "../src/config/services.ts";

test("cada categoria de serviço tem uma mensagem exclusiva e sem preço inventado", () => {
  const messages = services.map(getQuoteMessage);
  assert.equal(new Set(messages).size, services.length);
  for (const [index, service] of services.entries()) {
    assert.ok(messages[index].includes(service.name));
    assert.doesNotMatch(messages[index], /R\$/);
  }
  assert.match(messages[4], /objetivo do site, as páginas previstas/);
});

test("WhatsApp só usa um número no formato internacional em um endereço oficial", () => {
  // Número reservado a ficção, usado apenas como fixture.
  const sampleNumber = "12025550100";
  const message = getQuoteMessage(services[4]);
  const result = getWhatsAppUrl(
    message,
    `https://api.whatsapp.com/send?phone=${sampleNumber}&text=anterior`,
  );
  assert.ok(result);
  const url = new URL(result);
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, `/${sampleNumber}`);
  assert.equal(url.searchParams.get("text"), message);
  assert.equal(getWhatsAppUrl(message, null), null);
  assert.equal(getWhatsAppUrl(message, "https://wa.me/empresa"), null);
  assert.equal(getWhatsAppUrl(message, `https://wa.me.example/${sampleNumber}`), null);
});

test("redes e links afiliados exigem destinos HTTPS apropriados", () => {
  assert.deepEqual(getSocialLinks(), [
    { label: "Instagram", href: "https://www.instagram.com/mjtecnology.oficial/" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61597172218022" },
  ]);
  assert.deepEqual(
    getSocialLinks({
      instagram: "https://instagram.com/perfil-de-teste",
      facebook: "http://facebook.com/perfil-de-teste",
      tiktok: "https://tiktok.com.example/terceiro",
      youtube: null,
    }),
    [{ label: "Instagram", href: "https://instagram.com/perfil-de-teste" }],
  );
  const offer = "https://kiwify.app/fixture?afid=teste";
  assert.equal(getKiwifyAffiliateUrl(offer), null);
  assert.equal(getKiwifyAffiliateUrl(offer, [offer]), offer);
  const other = "https://kiwify.app.example/fixture";
  assert.equal(getKiwifyAffiliateUrl(other, [other]), null);
});

test("a oferta não divulga preço e os recursos provisórios permanecem sem dados inventados", () => {
  assert.ok(academyProducts.every((product) => product.price === null));
  assert.equal(officialLogo?.src, "/visuals/premium/logo-mj-tecnology.png");
  assert.equal(siteIdentity.origin, null);
  assert.equal(siteIdentity.socialImage?.src, "/visuals/premium/compartilhamento.webp");
  for (const { slug } of services) {
    assert.equal(getServiceContent(slug).image, serviceImages[slug]);
    assert.equal(getServiceArtwork(slug).fallback.src, `/visuals/${slug}.svg`);
  }
});

test("cada categoria encaminha o texto personalizado ao WhatsApp oficial", () => {
  for (const service of services) {
    const message = getQuoteMessage(service);
    const href = getWhatsAppUrl(message);
    assert.ok(href, service.slug);
    const url = new URL(href);
    assert.equal(url.origin + url.pathname, "https://wa.me/5592984827714");
    assert.equal(url.searchParams.get("text"), message);
  }
});
