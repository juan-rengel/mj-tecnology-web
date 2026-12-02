import assert from "node:assert/strict";
import test from "node:test";
import { academyProducts } from "../src/config/academy.ts";
import { getKiwifyAffiliateUrl } from "../src/config/commercial.ts";

test("Sistema IAs mantém os dois endereços aprovados e o afid original", () => {
  const [product] = academyProducts;
  assert.equal(product.status, "published");
  assert.equal(product.type, "affiliate");
  assert.equal(product.accessPeriod, "1 ano");
  assert.equal(product.producer, "69.240.956 CLEBERSON DA SILVA OLIVEIRA");
  const links = [
    [product.affiliateUrl, "https://kiwify.app/TgbXrBR?afid=p10zp7Y3"],
    [product.checkoutUrl, "https://pay.kiwify.com.br/bHG6tIG?afid=p10zp7Y3"],
  ] as const;

  for (const [configured, expected] of links) {
    const href = getKiwifyAffiliateUrl(configured);
    assert.equal(href, expected);
    assert.deepEqual(new URL(expected).searchParams.getAll("afid"), ["p10zp7Y3"]);
  }
});

test("links com afid ausente, vazio, duplicado ou alterado não são liberados", () => {
  const base = "https://kiwify.app/fixture";
  for (const href of [base, `${base}?afid=`, `${base}?afid=um&afid=outro`]) {
    assert.equal(getKiwifyAffiliateUrl(href, [href]), null);
  }
  assert.equal(getKiwifyAffiliateUrl("https://kiwify.app/TgbXrBR?afid=p10zp7y3"), null);
});
