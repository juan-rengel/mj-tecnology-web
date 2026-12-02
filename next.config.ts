import type { NextConfig } from "next";
import { assertPagesPublication } from "./src/config/business";

assertPagesPublication(process.env.CF_PAGES);

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
