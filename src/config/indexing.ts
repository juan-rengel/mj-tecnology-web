import { getHttpsUrl } from "./commercial.ts";
import { servicePath } from "./navigation.ts";
import { services } from "./services.ts";

export function resolveSiteOrigin(value: string | null): string | undefined {
  if (value === null || value === "") return undefined;

  const url = getHttpsUrl(value);
  if (!url || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("SITE_ORIGIN deve conter somente a origem HTTPS oficial.");
  }
  return url.origin;
}

export function indexableUrls(origin: string | undefined) {
  if (!origin) return [];

  // As páginas informativas aguardam confirmação dos dados legais.
  return [
    "/",
    "/servicos/",
    "/portfolio/",
    "/contato/",
    ...services.map(({ slug }) => servicePath(slug)),
  ].map((path) => ({ url: new URL(path, origin).href }));
}

export function crawlerPolicy(origin: string | undefined) {
  return origin
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: new URL("/sitemap.xml", origin).href }
    : { rules: { userAgent: "*", disallow: "/" } };
}
