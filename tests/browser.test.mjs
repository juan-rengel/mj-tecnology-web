import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { join, resolve, sep } from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { servicePath } from "../src/config/navigation.ts";
import { services } from "../src/config/services.ts";

const output = fileURLToPath(new URL("../out", import.meta.url));
const evidence = process.env.MJ_SCREENSHOTS;
const axeScript = process.env.MJ_AXE_SCRIPT;
const widths = [320, 360, 390, 430, 768, 1024, 1440, 1920];
const pages = [
  ["/", "inicio"],
  ["/servicos/", "catalogo"],
  ["/servicos/criacao-de-sites/", "servico"],
  ["/servicos/nexora/", "nexora"],
  ["/servicos/cursos-e-inteligencia-artificial/", "academy"],
  ["/contato/", "contato"],
  ["/portfolio/", "portfolio"],
  ["/politica-de-privacidade/", "privacidade"],
  ["/informacoes-comerciais/", "comercial"],
  ...services
    .filter(
      ({ slug }) =>
        !["criacao-de-sites", "nexora", "cursos-e-inteligencia-artificial"].includes(slug),
    )
    .map(({ slug }) => [servicePath(slug), slug]),
  ["/pagina-inexistente/", "erro-404", 404],
];
const contentTypes = {
  html: "text/html; charset=utf-8",
  txt: "text/plain; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  css: "text/css; charset=utf-8",
  svg: "image/svg+xml",
  png: "image/png",
  webp: "image/webp",
  woff2: "font/woff2",
};

const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    const path = resolve(output, `.${pathname}${pathname.endsWith("/") ? "index.html" : ""}`);
    if (!path.startsWith(output + sep)) {
      response.writeHead(404).end();
      return;
    }

    const body = await readFile(path);
    const extension = path.split(".").at(-1);
    response
      .writeHead(200, { "Content-Type": contentTypes[extension] ?? "application/octet-stream" })
      .end(body);
  } catch {
    response
      .writeHead(404, { "Content-Type": contentTypes.html })
      .end(await readFile(join(output, "404.html")));
  }
});

let browser;
let baseUrl;

before(async () => {
  await readFile(join(output, "index.html"));
  if (evidence) await mkdir(evidence, { recursive: true });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  });
});

after(async () => {
  await browser?.close();
  if (server.listening) await new Promise((done) => server.close(done));
});

for (const width of widths) {
  test(`exportação responsiva em ${width}px`, async () => {
    const page = await browser.newPage({
      viewport: { width, height: width < 768 ? 844 : 900 },
      hasTouch: width < 768,
    });
    const errors = [];
    const externalRequests = [];
    const auditIssues = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("request", (request) => {
      if (new URL(request.url()).origin !== baseUrl) externalRequests.push(request.url());
    });

    try {
      for (const [path, name, status = 200] of pages) {
        const response = await page.goto(baseUrl + path);
        assert.equal(response.status(), status, path);
        await page.locator("h1").waitFor();

        const noOverflow = await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        );
        assert.ok(noOverflow, `${path} excedeu ${width}px`);

        if (path === "/") {
          const active = page.locator(".swiper-initialized .swiper-slide-active");
          await active.getByRole("link", { name: /Criação de sites.*Ver detalhes/ }).waitFor();
          const bounds = await active.boundingBox();
          assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= width, "card central visível");
        }

        const reviewWidth = width === 390 || width === 768 || width === 1440;
        if (axeScript && reviewWidth) {
          await page.addScriptTag({ path: axeScript });
          const violations = await page.evaluate(async () => {
            await document.fonts.ready;
            const result = await window.axe.run({
              runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
            });
            return result.violations.map(({ id, nodes }) => ({
              id,
              targets: nodes.map(({ target }) => target),
            }));
          });
          if (violations.length) auditIssues.push({ path, violations });
        }

        if (evidence && reviewWidth) {
          await page.evaluate(async () => {
            await document.fonts.ready;
            const images = [...document.images].filter((image) => image.getClientRects().length);
            for (const image of images) image.loading = "eager";
            await Promise.all(images.map((image) => image.decode()));
          });
          const device = width === 390 ? "mobile" : width === 768 ? "tablet" : "desktop";
          await page.screenshot({
            path: join(evidence, `${name}-${device}.png`),
            fullPage: true,
            animations: "disabled",
          });
          if (name === "inicio") {
            const gallery = page.locator(".service-gallery");
            await gallery.screenshot({
              path: join(evidence, `carrossel-${device}.png`),
              animations: "disabled",
            });
          }
        }
      }

      assert.deepEqual(errors, []);
      assert.deepEqual(externalRequests, []);
      assert.deepEqual(auditIssues, [], `Acessibilidade em ${width}px`);
    } finally {
      await page.close();
    }
  });
}

test("carrossel responde a setas, teclado e indicadores, e abre detalhes", async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  try {
    await page.goto(baseUrl);
    const gallery = page.getByRole("region", { name: "Explore o catálogo" });
    const selected = gallery.locator(".swiper-slide-active");
    await selected.getByRole("link", { name: /Criação de sites.*Ver detalhes/ }).waitFor();

    const sideTransform = await gallery
      .locator(".swiper-slide-next")
      .evaluate((slide) => getComputedStyle(slide).transform);
    assert.notEqual(sideTransform, "none");

    const central = await selected.locator(".service-card-art").boundingBox();
    const x = Math.round(central.x + central.width * 0.3);
    const y = Math.round(central.y + central.height / 2);
    await page.mouse.move(x, y);
    await page.mouse.down();
    // Excede o limiar do Swiper mesmo quando o gesto dura mais de 300 ms.
    await page.mouse.move(x + central.width * 0.7, y, { steps: 12 });
    await page.mouse.up();
    await selected.getByRole("link", { name: /Cardápio digital.*Ver detalhes/ }).waitFor();

    const next = gallery.getByRole("button", { name: "Próximo item" });
    await next.click();
    await selected.getByRole("link", { name: /Criação de sites.*Ver detalhes/ }).waitFor();
    await next.click();
    await selected.getByRole("link", { name: /Tráfego pago.*Ver detalhes/ }).waitFor();
    await next.press("ArrowLeft");
    await selected.getByRole("link", { name: /Criação de sites.*Ver detalhes/ }).waitFor();
    await next.press("Home");
    await selected.getByRole("link", { name: /Artes publicitárias.*Ver detalhes/ }).waitFor();
    await next.press("End");
    await selected
      .getByRole("link", { name: /Cursos e inteligência artificial.*Ver detalhes/ })
      .waitFor();
    await gallery.getByRole("button", { name: "Identidade visual" }).click();
    await selected.getByRole("link", { name: /Identidade visual.*Ver detalhes/ }).click();
    await page.waitForURL("**/servicos/identidade-visual/");
    await page.getByRole("heading", { name: "Benefícios" }).waitFor();
    assert.match(
      await page.getByRole("link", { name: "Consultar orçamento" }).getAttribute("href"),
      /^https:\/\/wa\.me\/5592984827714\?text=/,
    );
    await page
      .getByRole("navigation", { name: "Navegação principal" })
      .getByRole("link", { name: "Contato" })
      .click();
    await page.waitForURL("**/contato/");
    await page.getByRole("heading", { name: "Vamos falar sobre seu projeto." }).waitFor();
  } finally {
    await page.close();
  }
});

test("gesto tátil seleciona outro card e o menu móvel restaura o foco", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });

  try {
    await page.goto(baseUrl);
    const active = page.locator(".swiper-initialized .swiper-slide-active");
    const card = active.getByRole("link", { name: /Criação de sites.*Ver detalhes/ });
    await card.waitFor();
    const box = await card.boundingBox();
    const client = await page.context().newCDPSession(page);
    const y = Math.round(box.y + box.height / 2);
    const x = Math.round(box.x + box.width * 0.75);

    await client.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (let offset = 18; offset <= 180; offset += 18) {
      await client.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: x - offset, y }],
      });
    }
    await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });

    await active.getByRole("link", { name: /Tráfego pago.*Ver detalhes/ }).waitFor();

    const menu = page.getByRole("button", { name: "Abrir menu" });
    await menu.click();
    const projects = page.getByRole("link", { name: "Projetos próprios" });
    await projects.focus();
    await projects.press("Escape");
    assert.ok(await menu.evaluate((element) => element === document.activeElement));
    await menu.press("Enter");
    await projects.click();
    await page.waitForURL("**/servicos/nexora/");
    await page.getByRole("heading", { name: "Módulos previstos" }).waitFor();
    assert.ok(await menu.isVisible());
  } finally {
    await page.close();
  }
});

test("movimento reduzido retira a perspectiva e a transição sem bloquear navegação", async () => {
  const page = await browser.newPage({
    reducedMotion: "reduce",
    viewport: { width: 390, height: 844 },
  });

  try {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(baseUrl);
    const gallery = page.locator(".service-gallery[data-reduced-motion=true]");
    await gallery.waitFor();
    const styles = await page.evaluate(() => ({
      slide: getComputedStyle(document.querySelector(".swiper-slide-next")).transform,
      track: getComputedStyle(document.querySelector(".swiper-wrapper")).transitionDuration,
      page: getComputedStyle(document.querySelector(".page-enter")).animationName,
    }));
    assert.deepEqual(styles, { slide: "none", track: "0s", page: "none" });
    await gallery.getByRole("button", { name: "Cardápio digital" }).click();
    await gallery
      .locator(".swiper-slide-active")
      .getByRole("link", { name: /Cardápio digital.*Ver detalhes/ })
      .waitFor();

    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.locator(".service-gallery[data-reduced-motion=false]").waitFor();
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});

test("portfólio amplia modelos por teclado e toque e devolve o foco ao fechar", async () => {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 850 }, hasTouch: width < 768 });
    try {
      await page.goto(baseUrl);
      await page.getByRole("link", { name: "Portfólio", exact: true }).click();
      await page.waitForURL("**/portfolio/");
      const button = page.getByRole("button", { name: "Ampliar Site institucional" });
      if (width < 768) await button.tap();
      else await button.press("Enter");
      const dialog = page.getByRole("dialog", { name: "Site institucional" });
      await dialog.getByText("Ilustração conceitual de demonstração.").waitFor();
      assert.equal(
        await dialog.locator("img").evaluate(async (image) => {
          await image.decode();
          return image.naturalWidth > 0;
        }),
        true,
      );
      const bounds = await dialog.boundingBox();
      assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= width);
      if (width < 768) await dialog.getByRole("button", { name: "Fechar visualização" }).tap();
      else await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      assert.ok(await button.evaluate((node) => document.activeElement === node));
    } finally {
      await page.close();
    }
  }
});

test("detalhe exibe mensagem de orçamento e Academy abre a oferta confirmada", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(`${baseUrl}/servicos/criacao-de-sites/`);
    const summary = page.getByText("Mensagem sugerida para orçamento");
    await summary.press("Enter");
    await page.getByText(/Gostaria de solicitar um orçamento para Criação de sites/).waitFor();
    const quote = new URL(
      await page.getByRole("link", { name: "Consultar orçamento" }).getAttribute("href"),
    );
    assert.equal(quote.origin + quote.pathname, "https://wa.me/5592984827714");
    assert.match(quote.searchParams.get("text"), /orçamento para Criação de sites/);

    await page.goto(`${baseUrl}/servicos/cursos-e-inteligencia-artificial/`);
    const product = page.locator(".academy-product");
    const productTitle = product.getByText("Sistema IAs — Domine a Inteligência Artificial");
    await product.getByText(/Produto de terceiros/).waitFor();
    assert.equal(await product.getAttribute("open"), null);
    await product.locator("summary").press("Enter");
    await product.getByText("Acesso ao treinamento por 1 ano.").waitFor();
    assert.ok(await productTitle.isVisible());
    await product.getByRole("link", { name: "Comprar agora" }).waitFor();
  } finally {
    await page.close();
  }
});

test("links afiliados abrem de forma isolada com afid intacto em desktop e mobile", async () => {
  const links = [
    ["Conhecer o treinamento", "https://kiwify.app/TgbXrBR?afid=p10zp7Y3"],
    ["Comprar agora", "https://pay.kiwify.com.br/bHG6tIG?afid=p10zp7Y3"],
  ];

  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    try {
      await page.goto(`${baseUrl}/servicos/cursos-e-inteligencia-artificial/`);
      const product = page.locator(".academy-product");
      await product.locator("summary").click();
      for (const [label, expected] of links) {
        const link = product.getByRole("link", { name: label });
        assert.equal(await link.getAttribute("href"), expected);
        assert.equal(await link.getAttribute("target"), "_blank");
        assert.deepEqual((await link.getAttribute("rel")).split(" ").sort(), [
          "noopener",
          "noreferrer",
          "sponsored",
        ]);
        const bounds = await link.boundingBox();
        assert.ok(bounds && bounds.x >= 0 && bounds.x + bounds.width <= width);

        // A resposta é local. O teste não abre um checkout real.
        await page.context().route(
          (url) => url.href === expected,
          (route) =>
            route.fulfill({ body: "Destino afiliado de teste", contentType: "text/plain" }),
        );
        const [popup] = await Promise.all([page.waitForEvent("popup"), link.click()]);
        await popup.waitForURL(expected);
        assert.equal(new URL(popup.url()).searchParams.get("afid"), "p10zp7Y3");
        assert.equal(await popup.evaluate(() => window.opener), null);
        await popup.close();
      }
    } finally {
      await page.close();
    }
  }
});

test("WebP de catálogo e detalhes decodificam em 16:9 no desktop e no mobile", async () => {
  const [cataloguePath] = pages.find(([, name]) => name === "catalogo");

  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    try {
      await page.goto(baseUrl);
      const images = page.locator(".service-gallery img.service-artwork");
      assert.equal(await images.count(), 9);
      assert.equal(await page.locator(".service-gallery img[fetchpriority=high]").count(), 1);
      assert.equal(await page.locator(".service-gallery img[loading=lazy]").count(), 8);

      await page.goto(baseUrl + cataloguePath);
      const catalogue = page.locator(".catalog-grid .service-artwork");
      assert.equal(await catalogue.count(), 9);
      assert.equal(await page.locator(".catalog-grid .service-artwork[loading=lazy]").count(), 9);
      for (const image of await catalogue.all()) {
        await image.scrollIntoViewIfNeeded();
        const details = await image.evaluate(async (element) => {
          await element.decode();
          const rect = element.getBoundingClientRect();
          return {
            path: new URL(element.currentSrc).pathname,
            naturalWidth: element.naturalWidth,
            naturalHeight: element.naturalHeight,
            ratio: rect.width / rect.height,
            fit: getComputedStyle(element).objectFit,
          };
        });
        assert.match(details.path, /^\/visuals\/premium\/.+\.webp$/);
        assert.equal(details.naturalWidth, 1600);
        assert.equal(details.naturalHeight, 900);
        assert.ok(Math.abs(details.ratio - 16 / 9) < 0.01);
        assert.equal(details.fit, "contain");
      }

      for (const [path, file] of [
        ["/servicos/criacao-de-sites/", "criacao-sites"],
        ["/servicos/nexora/", "nexora"],
        ["/servicos/cursos-e-inteligencia-artificial/", "mj-academy"],
      ]) {
        await page.goto(baseUrl + path);
        const image = page.locator(".feature-hero .service-artwork");
        const src = await image.evaluate(async (element) => {
          await element.decode();
          return new URL(element.currentSrc).pathname;
        });
        assert.equal(src, `/visuals/premium/${file}.webp`);
        assert.equal(await image.getAttribute("fetchpriority"), "high");
      }
    } finally {
      await page.close();
    }
  }
});

test("falha no download do WebP aciona o SVG local com o quadro preservado", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.route("**/visuals/premium/criacao-sites.webp", (route) => route.abort());
    await page.goto(`${baseUrl}/servicos/criacao-de-sites/`);
    const fallback = page.locator('.feature-hero img[src="/visuals/criacao-de-sites.svg"]');
    await fallback.waitFor();
    const ratio = await fallback.evaluate(async (element) => {
      await element.decode();
      const rect = element.getBoundingClientRect();
      return rect.width / rect.height;
    });
    assert.ok(Math.abs(ratio - 16 / 9) < 0.01);
  } finally {
    await page.close();
  }
});

test("WhatsApp e Facebook oficiais funcionam no desktop e no mobile", async () => {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, hasTouch: width < 768 });
    try {
      await page.goto(`${baseUrl}/contato/`);
      const whatsapp = page.getByRole("link", { name: "Falar pelo WhatsApp", exact: true });
      assert.equal(await whatsapp.getAttribute("href"), "https://wa.me/5592984827714");
      const facebook = page.locator("main").getByRole("link", { name: "Facebook", exact: true });
      assert.equal(await facebook.locator("svg").count(), 1);
      assert.equal(
        await facebook.getAttribute("href"),
        "https://www.facebook.com/profile.php?id=61597172218022",
      );
      assert.equal(await facebook.getAttribute("target"), "_blank");
      assert.equal(await facebook.getAttribute("rel"), "noopener noreferrer");
      await page
        .getByRole("contentinfo")
        .getByRole("link", { name: "Facebook", exact: true })
        .waitFor();

      await page.goto(`${baseUrl}/servicos/edicao-de-videos/`);
      const float = page.locator(".whatsapp-float");
      const quote = page.getByRole("link", { name: "Consultar orçamento" });
      const href = await quote.getAttribute("href");
      assert.equal(await float.getAttribute("href"), href);
      assert.match(new URL(href).searchParams.get("text"), /orçamento para Edição de vídeos/);
      // A navegação é simulada localmente e não inicia uma conversa real.
      await page.route(
        (url) => url.href === href,
        (route) => route.fulfill({ body: "WhatsApp de teste" }),
      );
      await quote.click();
      await page.waitForURL(href);
    } finally {
      await page.close();
    }
  }
});

test("botão flutuante móvel protege os controles do carrossel ao rolar", async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 680 }, hasTouch: true });

  try {
    await page.goto(baseUrl);
    await page.locator(".swiper-initialized").waitFor();
    const dock = page.locator(".whatsapp-float");
    await page.evaluate(() => {
      const control = document.querySelector(".gallery-controls").getBoundingClientRect();
      const button = document.querySelector(".whatsapp-float").getBoundingClientRect();
      window.scrollBy(0, control.top - button.top);
    });
    await page.locator('.whatsapp-float[data-occluded="true"]').waitFor({ state: "attached" });
    assert.equal(await dock.isVisible(), false);
    const next = page.getByRole("button", { name: "Próximo item" });
    await next.tap();
    await page
      .locator(".swiper-slide-active")
      .getByRole("link", { name: /Tráfego pago.*Ver detalhes/ })
      .waitFor();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await dock.waitFor();
  } finally {
    await page.close();
  }
});

test("logotipo carrega sem distorção nas três posições e favicon decodifica", async () => {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    try {
      await page.goto(baseUrl);
      const marks = ["header .site-header-inner > a img", "footer .wordmark img"];
      if (width === 390) {
        await page.getByRole("button", { name: "Abrir menu" }).click();
        marks.push(".mobile-menu-brand img");
      } else {
        assert.equal(await page.locator(".mobile-menu-brand").isVisible(), false);
      }

      for (const selector of marks) {
        const mark = page.locator(selector);
        await mark.scrollIntoViewIfNeeded();
        const dimensions = await mark.evaluate(async (image) => {
          await image.decode();
          const { width, height } = image.getBoundingClientRect();
          return {
            source: new URL(image.currentSrc).pathname,
            natural: [image.naturalWidth, image.naturalHeight],
            ratio: width / height,
          };
        });
        assert.equal(dimensions.source, "/visuals/premium/logo-mj-tecnology.webp");
        assert.deepEqual(dimensions.natural, [336, 189]);
        assert.ok(Math.abs(dimensions.ratio - 1672 / 941) < 0.01);
      }

      assert.deepEqual(
        await page.evaluate(async () => {
          const image = new Image();
          image.src = document.querySelector('link[rel="icon"]').href;
          await image.decode();
          return [image.naturalWidth, image.naturalHeight];
        }),
        [64, 64],
      );
    } finally {
      await page.close();
    }
  }
});

test("Instagram oficial pode ser acessado no cabeçalho, menu mobile e contatos", async () => {
  const url = "https://www.instagram.com/mjtecnology.oficial/";
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    try {
      await page.goto(`${baseUrl}/contato/`);
      if (width === 390) await page.getByRole("button", { name: "Abrir menu" }).click();
      for (const selector of [".site-nav", "main", "footer"]) {
        const link = page.locator(selector).getByRole("link", { name: "Instagram", exact: true });
        assert.equal(await link.getAttribute("href"), url);
        assert.equal(await link.getAttribute("target"), "_blank");
        assert.equal(await link.getAttribute("rel"), "noopener noreferrer");
        await link.waitFor();
      }
    } finally {
      await page.close();
    }
  }
});

test("Identidade visual abre no primeiro clique ou toque do card lateral", async () => {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, hasTouch: width < 768 });
    try {
      await page.goto(baseUrl);
      const gallery = page.getByRole("region", { name: "Explore o catálogo" });
      async function visibleIdentityCard() {
        await gallery.locator(".swiper-initialized").waitFor();
        await gallery.getByRole("button", { name: "Artes publicitárias" }).click();
        await gallery
          .locator(".swiper-slide-active")
          .getByRole("link", { name: /Artes publicitárias/ })
          .waitFor();

        const side = gallery.locator(".swiper-slide-next .service-card");
        const point = await page.waitForFunction(
          (element) => {
            if (element.closest(".swiper").swiper.animating) return null;
            const rect = element.getBoundingClientRect();
            const left = Math.max(6, rect.left + 6);
            const right = Math.min(innerWidth - 6, rect.right - 6);
            // Escolhe uma área interna do card projetado, longe de bordas e cantos.
            for (const fraction of [0.5, 0.35, 0.65, 0.25, 0.75]) {
              const y = Math.round(rect.top + rect.height * fraction);
              for (let x = Math.ceil(left); x <= right; x += 3) {
                const inside = [
                  [x, y],
                  [x - 4, y],
                  [x + 4, y],
                  [x, y - 4],
                  [x, y + 4],
                ];
                if (
                  inside.every(([px, py]) => element.contains(document.elementFromPoint(px, py)))
                ) {
                  return { x, y };
                }
              }
            }
            return null;
          },
          await side.elementHandle(),
          { timeout: 5000 },
        );
        return point.jsonValue();
      }

      const point = await visibleIdentityCard();
      if (width < 768) await page.touchscreen.tap(point.x, point.y);
      else await page.mouse.click(point.x, point.y);

      await page.waitForURL(`${baseUrl}/servicos/identidade-visual/`, { timeout: 5000 });
      await page
        .getByRole("heading", { level: 1, name: "Identidade visual", exact: true })
        .waitFor();

      await page.goto(baseUrl);
      await gallery.locator(".swiper-initialized").waitFor();
      await gallery.getByRole("button", { name: "Identidade visual", exact: true }).click();
      const selected = gallery.locator(".swiper-slide-active");
      await selected.getByRole("link", { name: /Identidade visual/ }).waitFor();
      await page.waitForFunction(() => !document.querySelector(".swiper").swiper.animating);
      const artwork = selected.locator(".service-card-art");
      await artwork.scrollIntoViewIfNeeded();
      const gesture = await page.waitForFunction(
        (element) => {
          const rect = element.getBoundingClientRect();
          const x = Math.round(rect.x + rect.width * 0.75);
          const y = Math.round(rect.y + rect.height / 2);
          return element.contains(document.elementFromPoint(x, y))
            ? { start: { x, y }, distance: Math.round(rect.width * 0.7) }
            : null;
        },
        await artwork.elementHandle(),
        { timeout: 5000 },
      );
      const { start, distance } = await gesture.jsonValue();
      if (width < 768) {
        const client = await page.context().newCDPSession(page);
        await client.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [start] });
        for (let step = 1; step <= 10; step++) {
          await client.send("Input.dispatchTouchEvent", {
            type: "touchMove",
            touchPoints: [{ x: start.x - (distance * step) / 10, y: start.y }],
          });
        }
        await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      } else {
        await page.mouse.move(start.x, start.y);
        await page.mouse.down();
        await page.mouse.move(start.x - distance, start.y, { steps: 12 });
        await page.mouse.up();
      }

      await selected.getByRole("link", { name: /Edição de vídeos/ }).waitFor({ timeout: 5000 });
      assert.equal(new URL(page.url()).pathname, "/");
    } finally {
      await page.close();
    }
  }
});

for (const [name, slug, heading = name] of [
  ["Artes publicitárias", "artes-publicitarias"],
  ["Identidade visual", "identidade-visual"],
  ["Edição de vídeos", "edicao-de-videos"],
  ["Cardápio digital", "cardapio-digital"],
  ["Criação de sites", "criacao-de-sites"],
  ["Tráfego pago", "trafego-pago"],
  ["Sistemas personalizados", "sistemas-personalizados"],
  ["NEXORA", "nexora"],
  ["Cursos e inteligência artificial", "cursos-e-inteligencia-artificial", "MJ Academy"],
]) {
  test(`card ${name} abre o destino correto com mouse, toque e teclado`, async () => {
    const destination = `/servicos/${slug}/`;
    for (const input of ["mouse", "toque", "teclado"]) {
      const touch = input === "toque";
      const page = await browser.newPage({
        viewport: { width: touch ? 390 : 1440, height: 900 },
        hasTouch: touch,
      });
      try {
        await page.goto(baseUrl);
        const gallery = page.getByRole("region", { name: "Explore o catálogo" });
        await gallery.locator(".swiper-initialized").waitFor();
        const indicator = gallery.getByRole("button", { name, exact: true });
        if (input === "teclado") await indicator.press("Enter");
        else if (touch) await indicator.tap();
        else await indicator.click();

        const link = gallery.locator(".swiper-slide-active").getByRole("link", {
          name: new RegExp(`${name}.*Ver detalhes`),
        });
        assert.equal(await link.getAttribute("href"), destination, input);
        if (input === "teclado") await link.press("Enter");
        else if (touch) await link.tap();
        else await link.click();

        await page.waitForURL(baseUrl + destination, { timeout: 5000 });
        await page.getByRole("heading", { level: 1, name: heading, exact: true }).waitFor();
      } finally {
        await page.close();
      }
    }
  });
}
