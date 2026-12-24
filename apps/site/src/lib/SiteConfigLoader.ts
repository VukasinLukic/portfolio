import { readFileSync } from "node:fs";
import { join } from "node:path";
import { validatePortfolioConfig, type PortfolioConfig } from "@fortfolio/engine";
import { getSiteName, SITES_DIR } from "./site.ts";

//FZ-23: pri buildu cita sites/$SITE/portfolio.json i proverava ga istom semom kao alat
export function loadSiteConfig(): PortfolioConfig {
    const site = getSiteName();
    const file = join(SITES_DIR, site, "portfolio.json");

    const result = validatePortfolioConfig(JSON.parse(readFileSync(file, "utf8")));
    if (!result.ok) {
        //greska prekida build, pa na Vercel-u ostaje prethodna verzija sajta
        const details = result.errors.map((error) => `  ${error.path || "(root)"}: ${error.message}`).join("\n");
        throw new Error(`sites/${site}/portfolio.json is invalid (${result.code}):\n${details}`);
    }
    return result.config;
}
