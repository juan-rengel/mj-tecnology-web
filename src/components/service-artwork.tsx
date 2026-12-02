"use client";

import Image from "next/image";
import { useState } from "react";
import { getServiceArtwork } from "../config/brand";
import type { ServiceSlug } from "../config/services";

export function ServiceArtwork({
  slug,
  priority = false,
}: {
  slug: ServiceSlug;
  priority?: boolean;
}) {
  const { primary, fallback } = getServiceArtwork(slug);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const image = failedSrc === primary.src ? fallback : primary;

  return (
    <Image
      {...image}
      alt=""
      className="service-artwork"
      draggable={false}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      onError={image.src !== fallback.src ? () => setFailedSrc(primary.src) : undefined}
    />
  );
}
