import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validatePortfolioConfig } from "../src/schema/validate.ts";

//pravi primer iz repoa; putanja je relativna u odnosu na ovaj fajl, ne na folder iz kog se pokrece
const vukasinUrl = new URL("../../../sites/vukasin/portfolio.json", import.meta.url);
const vukasin = JSON.parse(readFileSync(vukasinUrl, "utf8"));

//svaki test menja svoju kopiju, da ne pokvari primer za ostale
function copyOfVukasin() {
    return structuredClone(vukasin);
}

test("vukasin portfolio.json is valid", () => {
    const result = validatePortfolioConfig(vukasin);
    assert.equal(result.ok, true);
});

//SK-10 korak 1: pogresna verzija se odbija pre provere ostalih polja
test("wrong schemaVersion is rejected", () => {
    const config = copyOfVukasin();
    config.schemaVersion = 2;

    const result = validatePortfolioConfig(config);
    assert.equal(result.ok, false);
    if (result.ok) return;
    assert.equal(result.code, "UNSUPPORTED_VERSION");
    assert.equal(result.errors[0].path, "schemaVersion");
});

test("unknown section variant is rejected with field path", () => {
    const config = copyOfVukasin();
    config.sections[0].variant = "fullscreen";

    const result = validatePortfolioConfig(config);
    assert.equal(result.ok, false);
    if (result.ok) return;
    assert.equal(result.code, "VALIDATION_ERROR");
    assert.ok(result.errors.some((error) => error.path === "sections.0.variant"));
});

test("duplicate section key is rejected with field path", () => {
    const config = copyOfVukasin();
    config.sections[1].key = config.sections[0].key;

    const result = validatePortfolioConfig(config);
    assert.equal(result.ok, false);
    if (result.ok) return;
    assert.equal(result.code, "VALIDATION_ERROR");
    assert.ok(result.errors.some((error) => error.path === "sections.1.key"));
});

//dodaje kopiju prve sekcije datog tipa na kraj, sa novim kljucem, da padne samo zbog tipa
function withSecondSection(type: string) {
    const config = copyOfVukasin();
    const original = config.sections.find((section: { type: string }) => section.type === type);
    assert.ok(original, `vukasin has no ${type} section`);
    config.sections.push({ ...structuredClone(original), key: "second" });
    return config;
}

for (const type of ["HERO", "CONTACT"]) {
    test(`second ${type} section is rejected with field path`, () => {
        const config = withSecondSection(type);

        const result = validatePortfolioConfig(config);
        assert.equal(result.ok, false);
        if (result.ok) return;
        assert.deepEqual(result.errors.map((error) => error.path), [`sections.${config.sections.length - 1}.type`]);
    });
}

test("second ABOUT section is allowed", () => {
    assert.equal(validatePortfolioConfig(withSecondSection("ABOUT")).ok, true);
});
