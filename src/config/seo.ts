import type { Metadata } from "next";
import { officialFavicon, siteIdentity } from "./brand";
import { getHttpsUrl } from "./commercial";

const name = "MJ Tecnology";
const defaultDescription =
  "Tecnologia, desenvolvimento de software, inteligência artificial e marketing digital.";

export const siteOrigin = getHttpsUrl(siteIdentity.origin)?.origin;

export function pageMetadata(
  path: string,
  title?: string,
  description = defaultDescription,
): Metadata {
  const label = title ? `${title} | ${name}` : name;
  const socialImage =
    siteOrigin && siteIdentity.socialImage
      ? { ...siteIdentity.socialImage, url: new URL(siteIdentity.socialImage.src, siteOrigin).href }
      : undefined;
  const canonical = siteOrigin ? new URL(path, siteOrigin).href : undefined;

  return {
    title: title ?? { default: name, template: "%s | MJ Tecnology" },
    description,
    ...(officialFavicon && { icons: { icon: officialFavicon } }),
    ...(siteOrigin && { metadataBase: new URL(siteOrigin), alternates: { canonical } }),
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: name,
      title: label,
      description,
      url: canonical,
      images: socialImage && [socialImage],
    },
    twitter: {
      card: siteIdentity.socialImage ? "summary_large_image" : "summary",
      title: label,
      description,
      images: socialImage && [socialImage],
    },
  };
}
