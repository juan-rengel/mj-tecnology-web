import type { Metadata } from "next";
import { siteIdentity } from "./brand";
import { getHttpsUrl } from "./commercial";

const name = "MJ Tecnology";
const defaultDescription =
  "Tecnologia, desenvolvimento de software, inteligência artificial e marketing digital.";

const origin = getHttpsUrl(siteIdentity.origin)?.origin;

export function pageMetadata(
  path: string,
  title?: string,
  description = defaultDescription,
): Metadata {
  const label = title ? `${title} | ${name}` : name;
  const socialImage =
    origin && siteIdentity.socialImage
      ? { ...siteIdentity.socialImage, url: new URL(siteIdentity.socialImage.src, origin).href }
      : undefined;
  const canonical = origin ? new URL(path, origin).href : undefined;

  return {
    title: title ?? { default: name, template: "%s | MJ Tecnology" },
    description,
    ...(origin && { metadataBase: new URL(origin), alternates: { canonical } }),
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
      card: socialImage ? "summary_large_image" : "summary",
      title: label,
      description,
      images: socialImage && [socialImage],
    },
  };
}
