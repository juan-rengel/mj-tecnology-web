import assert from "node:assert/strict";
import test from "node:test";
import { crawlerPolicy, indexableUrls, resolveSiteOrigin } from "../src/config/indexing.ts";

test("SEO só aceita uma origem HTTPS válida e o build sem domínio bloqueia a indexação", () => {
  assert.equal(resolveSiteOrigin(null), undefined);
  assert.deepEqual(crawlerPolicy(undefined), { rules: { userAgent: "*", disallow: "/" } });
  assert.deepEqual(indexableUrls(undefined), []);

  for (const value of [
    "http://site.test",
    "https://site.test/pasta",
    "https://site.test/?preview=1",
    "https://site.test/#texto",
    "https://usuario:senha@site.test",
  ]) {
    assert.throws(() => resolveSiteOrigin(value), /SITE_ORIGIN/);
  }
});

test("a origem configurada gera sitemap absoluto sem páginas informativas em revisão", () => {
  const origin = resolveSiteOrigin("https://site.test/");
  const pages = indexableUrls(origin);
  assert.equal(pages.length, 13);
  assert.equal(new Set(pages.map(({ url }) => url)).size, 13);
  assert.ok(pages.every(({ url }) => new URL(url).origin === origin));
  assert.ok(pages.some(({ url }) => url.endsWith("/servicos/nexora/")));
  assert.ok(pages.every(({ url }) => !/privacidade|informacoes-comerciais|404/.test(url)));
  assert.deepEqual(crawlerPolicy(origin), {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://site.test/sitemap.xml",
  });
});
