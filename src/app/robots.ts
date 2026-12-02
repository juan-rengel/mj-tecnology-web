import type { MetadataRoute } from "next";
import { crawlerPolicy } from "../config/indexing";
import { siteOrigin } from "../config/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return crawlerPolicy(siteOrigin);
}
