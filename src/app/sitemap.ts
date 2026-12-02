import type { MetadataRoute } from "next";
import { indexableUrls } from "../config/indexing";
import { siteOrigin } from "../config/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexableUrls(siteOrigin);
}
