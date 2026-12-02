import assert from "node:assert/strict";
import { access, readdir, readFile } from "node:fs/promises";
import test from "node:test";
import { serviceImages, siteIdentity } from "../src/config/brand.ts";
import { getQuoteMessage, getWhatsAppUrl } from "../src/config/commercial.ts";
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
    const heading = slug === "cursos-e-inteligencia-artificial" ? "MJ Academy" : name;
    assert.ok(detail.includes(`${heading}</h1>`), path);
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

test("o catálogo exibe as categorias e referencia nove ilustrações locais", async () => {
  const catalog = await readExport("servicos/index.html");

  for (const { slug } of services) {
    assert.ok(catalog.includes(`src="${serviceImages[slug]}"`), slug);
    assert.match(await readExport(`visuals/${slug}.svg`), /<svg\b/);
  }

  assert.match(catalog, /Sistema próprio/);
  assert.match(catalog, /Produtos digitais/);
});

test("o detalhe comercial exibe benefício, modelo conceitual e rota de atendimento", async () => {
  const [service, contact] = await Promise.all([
    readExport("servicos/criacao-de-sites/index.html"),
    readExport("contato/index.html"),
  ]);
  for (const text of [
    "Benefícios",
    "Modelos ilustrativos",
    "Exemplos conceituais",
    "Como funciona o orçamento",
    "497,00",
  ]) {
    assert.ok(service.includes(text), text);
  }
  assert.match(service, /href="https:\/\/wa\.me\/5592984827714\?text=/);
  assert.match(contact, /href="https:\/\/wa\.me\/5592984827714"/);
});

test("NEXORA descreve módulos previstos e a Academy exibe a oferta confirmada", async () => {
  const [nexora, academy] = await Promise.all([
    readExport("servicos/nexora/index.html"),
    readExport("servicos/cursos-e-inteligencia-artificial/index.html"),
  ]);
  for (const text of [
    "Módulos previstos",
    "Sistema de vendas",
    "PDV",
    "Produtos e estoque",
    "Caixa",
    "Pedidos",
    "Entregas",
    "Gestão empresarial",
    "Desenvolvido por MJ Tecnology.",
  ]) {
    assert.ok(nexora.includes(text), text);
  }
  assert.match(academy, /Sistema IAs — Domine a Inteligência Artificial/);
  assert.match(academy, /Produto de terceiros/);
  assert.match(academy, /Acesso ao treinamento por 1 ano/);
  assert.match(academy, /Conhecer o treinamento/);
  assert.match(academy, /Comprar agora/);
  assert.doesNotMatch(academy, /R\$|Produto previsto/);
  assert.match(academy, /poderá receber comissão/);
  assert.match(academy, /externamente pela Kiwify/);
});

test("a exportação inclui portfólio, privacidade, informações comerciais e SEO", async () => {
  const [home, portfolio, policy, commercial] = await Promise.all([
    readExport("index.html"),
    readExport("portfolio/index.html"),
    readExport("politica-de-privacidade/index.html"),
    readExport("informacoes-comerciais/index.html"),
  ]);

  for (const [path, heading, html] of [
    ["portfolio", "Portfólio demonstrativo", portfolio],
    ["politica-de-privacidade", "Política de privacidade", policy],
    ["informacoes-comerciais", "Informações comerciais", commercial],
  ]) {
    assert.ok(home.includes(`href="/${path}/"`));
    assert.ok(html.includes(`${heading}</h1>`));
    assert.match(html, /property="og:title"/);
    assert.match(html, /name="twitter:card"/);
    assert.doesNotMatch(html, /rel="canonical"/);
    assert.ok(html.includes(`property="og:image" content="${siteIdentity.socialImage.src}"`));
  }
  assert.match(home, /class="whatsapp-float/);
  assert.match(portfolio, /Ilustração conceitual de demonstração/);
});

test("os dez WebP chegam à exportação sem alteração de bytes", async () => {
  const paths = [...Object.values(serviceImages), siteIdentity.socialImage.src];
  assert.equal(new Set(paths).size, 10);
  for (const path of paths) {
    const [source, exported] = await Promise.all([
      readFile(new URL(`../public${path}`, import.meta.url)),
      readFile(new URL(`../out${path}`, import.meta.url)),
    ]);
    assert.equal(exported.toString("ascii", 0, 4), "RIFF", path);
    assert.equal(exported.toString("ascii", 8, 12), "WEBP", path);
    assert.equal(exported.equals(source), true, path);
  }
});

test("exportação usa o logotipo oficial no cabeçalho, rodapé e menu mobile", async () => {
  const home = await readExport("index.html");
  assert.equal(
    [...home.matchAll(/<img[^>]*src="\/visuals\/premium\/logo-mj-tecnology\.png"[^>]*>/g)].length,
    3,
  );
  assert.doesNotMatch(home, /class="wordmark-initials"/);
  assert.match(home, /rel="icon" href="\/favicon-mj\.png"/);
});

test("contato e rodapé exportam o Facebook oficial com abertura protegida", async () => {
  const [home, contact] = await Promise.all([
    readExport("index.html"),
    readExport("contato/index.html"),
  ]);
  const facebook =
    'href="https://www.facebook.com/profile.php?id=61597172218022" target="_blank" rel="noopener noreferrer"';
  assert.ok(home.includes(facebook));
  assert.equal(contact.split(facebook).length - 1, 2);
  assert.doesNotMatch(contact, /href="(?:https:\/\/(?:www\.)?(?:tiktok|youtube)\.com|mailto:)/);
});

test("PNG oficial e favicon mantêm as dimensões, transparência e bytes no build", async () => {
  for (const [file, width, height] of [
    ["visuals/premium/logo-mj-tecnology.png", 1672, 941],
    ["favicon-mj.png", 64, 64],
  ]) {
    const [source, output] = await Promise.all([
      readFile(new URL(`../public/${file}`, import.meta.url)),
      readFile(new URL(`../out/${file}`, import.meta.url)),
    ]);
    assert.ok(output.equals(source), file);
    assert.equal(output.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", file);
    assert.equal(output.readUInt32BE(16), width, file);
    assert.equal(output.readUInt32BE(20), height, file);
    assert.equal(output[25], 6, file);
  }
});

test("artefato estático contém regras de indexação, 404 e cabeçalhos do Pages", async () => {
  const [robots, sitemap, missing, headers, policy] = await Promise.all([
    readExport("robots.txt"),
    readExport("sitemap.xml"),
    readExport("404.html"),
    readExport("_headers"),
    readExport("politica-de-privacidade/index.html"),
  ]);
  assert.match(robots, /Disallow: \//);
  assert.doesNotMatch(robots, /Sitemap:/);
  assert.match(sitemap, /<urlset\b/);
  assert.doesNotMatch(sitemap, /<loc>/);
  assert.match(missing, /Página não encontrada/);
  assert.match(missing, /name="robots" content="noindex"/);
  assert.match(policy, /name="robots" content="noindex, follow"/);
  assert.match(headers, /X-Content-Type-Options: nosniff/);
  assert.match(headers, /X-Frame-Options: DENY/);
  assert.match(headers, /Referrer-Policy: strict-origin-when-cross-origin/);
});

test("os sete serviços exportam o destino oficial com o texto de orçamento de cada um", async () => {
  for (const service of services) {
    if (!["startingAt", "quote"].includes(service.pricing.kind)) continue;
    const html = await readExport(`${servicePath(service.slug).slice(1)}index.html`);
    const url = getWhatsAppUrl(getQuoteMessage(service));
    assert.ok(url?.startsWith("https://wa.me/5592984827714?text="));
    assert.ok(html.includes(`href="${url}"`), service.slug);
  }
});

test("páginas têm títulos próprios e a saída exclui arquivos de desenvolvimento", async () => {
  const urls = [
    "",
    "contato/",
    "servicos/",
    "portfolio/",
    "politica-de-privacidade/",
    "informacoes-comerciais/",
    ...services.map(({ slug }) => servicePath(slug).slice(1)),
  ];
  const titles = new Set();
  for (const url of urls) {
    const html = await readExport(`${url}index.html`);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title), url);
    titles.add(title);
    assert.match(html, /name="description" content="[^"]+"/, url);
  }

  const files = await readdir(new URL("../out/", import.meta.url), { recursive: true });
  assert.ok(
    files.every(
      (path) =>
        !/(^|\/)(\.env|\.git|node_modules|README\.md|package\.json)|\.(?:map|zip)$/.test(path),
    ),
  );
});

test("Instagram e avisos de privacidade são exportados sem liberar indexação", async () => {
  const [home, contact, commercial, privacy] = await Promise.all([
    readExport("index.html"),
    readExport("contato/index.html"),
    readExport("informacoes-comerciais/index.html"),
    readExport("politica-de-privacidade/index.html"),
  ]);
  const instagram =
    'href="https://www.instagram.com/mjtecnology.oficial/" target="_blank" rel="noopener noreferrer"';
  assert.equal(home.split(instagram).length - 1, 2);
  assert.equal(contact.split(instagram).length - 1, 3);
  for (const text of [
    "Juan José Rengel Linares",
    "prestador autônomo",
    "Manaus — AM",
    "Sem estabelecimento aberto ao público.",
  ]) {
    assert.ok(commercial.includes(text), text);
  }
  for (const text of ["Cloudflare", "Meta", "Kiwify", "WhatsApp oficial de privacidade"]) {
    assert.ok(privacy.includes(text), text);
  }
  assert.match(
    privacy,
    /href="https:\/\/wa\.me\/5592984827714\?text=[^"]+">WhatsApp oficial de privacidade<\/a>/,
  );
  assert.match(home, /name="robots" content="noindex, follow"/);
  assert.doesNotMatch(home, /rel="canonical"|mj-tecnology\.pages\.dev/);
});
