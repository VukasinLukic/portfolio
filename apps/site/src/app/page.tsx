import type { Metadata } from "next";
import { PortfolioRenderer } from "@fortfolio/engine";
import { loadSiteConfig } from "../lib/SiteConfigLoader.ts";

const config = loadSiteConfig();

//FZ-24: naslov i opis za pretrazivace nastaju iz konfiguracije
export const metadata: Metadata = {
    title: config.meta.title,
    description: config.profile.headline ?? config.profile.bio,
};

export default function Home() {
    return <PortfolioRenderer config={config} />;
}
