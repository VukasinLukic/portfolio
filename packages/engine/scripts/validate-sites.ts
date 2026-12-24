import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { validatePortfolioConfig } from "../src/schema/validate.ts";


//pokrece se iz korena repozitorijuma: npm run validate:sites
const sitesDir = join(process.cwd(), "sites");
let failed = false;

for (const site of readdirSync(sitesDir)) {
    const file = join(sitesDir, site, "portfolio.json");

    let json: unknown;
    try {
        json = JSON.parse(readFileSync(file, "utf8"));
    } catch (error) {
        console.error(`✗ ${site}: cannot read portfolio.json (${(error as Error).message})`);
        failed = true;
        continue;
    }

    const result = validatePortfolioConfig(json);
    if (result.ok) {
        console.log(`✓ ${site}`);
        continue;
    }

    failed = true;
    console.error(`✗ ${site}: ${result.code}`);
    for (const error of result.errors) {
        console.error(`    ${error.path}: ${error.message}`);
    }
}

//izlazni kod 1 obara CI i build, kao sto trazi FZ-23
process.exitCode = failed ? 1 : 0;