import { cpSync, existsSync, rmSync } from "node:fs";
import { join } from "node:path";
import type { NextConfig } from "next";
import { getSiteName, SITES_DIR } from "./src/lib/site.ts";

//slike iz sites/$SITE/assets idu u public/assets, pa ih sajt servira kao /assets/... (imageSchema)
function copySiteAssets() {
  const assets = join(SITES_DIR, getSiteName(), "assets");
  const publicAssets = join(process.cwd(), "public", "assets");
  rmSync(publicAssets, { recursive: true, force: true });
  if (existsSync(assets)) cpSync(assets, publicAssets, { recursive: true });
}

//typegen (npm run typecheck) ucitava ovaj fajl bez SITE; tada nema sta da se kopira,
//a build bez SITE ionako prekida SiteConfigLoader sa jasnom porukom
if (process.env.SITE || process.env.NODE_ENV === "development") copySiteAssets();

const nextConfig: NextConfig = {
  //staticki izvoz u out/: sajt nema server ni bazu (SK-01)
  output: "export",
  //staticki izvoz nema server koji bi optimizovao slike
  images: { unoptimized: true },
  transpilePackages: ["@fortfolio/engine"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
