import type { Metadata } from "next";
import { officialFavicon, siteIdentity } from "./brand";
import { businessIdentity, publication } from "./business";
import { resolveSiteOrigin } from "./indexing";

const name = businessIdentity.brand;
const defaultDescription =
  "Tecnologia, desenvolvimento de software, inteligência artificial e marketing digital.";

export const siteOrigin = publication.legalApproved
  ? resolveSiteOrigin(process.env.SITE_ORIGIN ?? siteIdentity.origin)
  : undefined;

export function pageMetadata(
  path: string,
  title?: string,
  description = defaultDescription,
  { index = true }: { index?: boolean } = {},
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
    ...((!index || !publication.legalApproved) && { robots: { index: false, follow: true } }),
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
