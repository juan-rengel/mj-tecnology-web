import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import { servicePath } from "../src/config/navigation.ts";
import { services } from "../src/config/services.ts";

function readExport(path) {
  return readFile(new URL(`../out/${path}`, import.meta.url), "utf8");
}

test("a exportação inclui início, catálogo, detalhes e página 404 em português", async () => {
  const [home, catalog, notFound] = await Promise.all([
    readExport("index.html"),
    readExport("servicos/index.html"),
    readExport("404.html"),
  ]);

  assert.match(home, /<html lang="pt-BR"/);
  assert.ok(home.includes('href="/servicos/"'));
  assert.ok(notFound.includes("Página não encontrada"));

  for (const { slug, name } of services) {
    const path = servicePath(slug);
    assert.ok(catalog.includes(`href="${path}"`), path);
    const detail = await readExport(`${path.slice(1)}index.html`);
    assert.ok(detail.includes(`${name}</h1>`), path);
  }
});

test("o HTML exportado referencia CSS e JavaScript locais existentes", async () => {
  const home = await readExport("index.html");
  const assets = Array.from(
    home.matchAll(/(?:href|src)="(\/_next\/static\/[^"]+)"/g),
    ([, path]) => path,
  );
  assert.ok(assets.some((path) => path.endsWith(".css")));
  assert.ok(assets.some((path) => path.endsWith(".js")));

  await Promise.all(assets.map((path) => access(new URL(`../out${path}`, import.meta.url))));
});
