import { join } from "node:path";

//koren repozitorijuma gledano iz apps/site, odakle se pokrecu next dev i next build
export const SITES_DIR = join(process.cwd(), "..", "..", "sites");

//koji portfolio se gradi: promenljiva SITE=<ime> (Vercel projekat svakog clana)
//obavezna za production build; u dev rezimu podrazumevano vukasin
export function getSiteName(): string {
    const site = process.env.SITE ?? (process.env.NODE_ENV === "development" ? "vukasin" : "");
    //ime foldera mora biti slug, da SITE=../.. ne bi citao fajlove van sites/
    if (!/^[a-z0-9-]+$/.test(site)) {
        throw new Error(`SITE must be a folder name from sites/, e.g. SITE=vukasin (got "${site}").`);
    }
    return site;
}
