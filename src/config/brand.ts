import type { ServiceSlug } from "./services.ts";

type LocalImage = { src: `/${string}`; width: number; height: number };

export const officialLogo: LocalImage | null = null;

// Register an approved 800:520 WebP under /media/services for each slug.
export const serviceImages: Partial<Record<ServiceSlug, `/${string}.webp`>> = {};

export const siteIdentity: {
  origin: string | null;
  socialImage: (LocalImage & { alt: string }) | null;
} = {
  origin: null,
  socialImage: null,
};
