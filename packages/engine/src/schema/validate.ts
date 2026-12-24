import { portfolioConfigSchema, SCHEMA_VERSION, type PortfolioConfig } from "./config.ts";

export type ConfigError = {
    path: string;
    message: string;
};

export type ValidationResult =
    | { ok: true; config: PortfolioConfig }
    | { ok: false; code: "UNSUPPORTED_VERSION" | "VALIDATION_ERROR"; errors: ConfigError[] };

export function validatePortfolioConfig(input: unknown): ValidationResult {
    if (typeof input !== "object" || input === null || Array.isArray(input)) {
        return {
            ok: false,
            code: "VALIDATION_ERROR",
            errors: [{ path: "", message: "Config must be a JSON object." }],
        };
    }

    //SK-10 korak 1: prvo verzija, da ne bismo prijavljivali greske po poljima nepoznatog formata
    const version = (input as { schemaVersion?: unknown }).schemaVersion;
    if (version !== SCHEMA_VERSION) {
        return {
            ok: false,
            code: "UNSUPPORTED_VERSION",
            errors: [{ path: "schemaVersion", message: `Unsupported schemaVersion. Expected ${SCHEMA_VERSION}.` }],
        };
    }

    //SK-10 koraci 2 i 3: cela sema odjednom, sa listom svih gresaka
    const result = portfolioConfigSchema.safeParse(input);
    if (!result.success) {
        return {
            ok: false,
            code: "VALIDATION_ERROR",
            errors: result.error.issues.map((issue) => ({
                path: issue.path.join("."),
                message: issue.message,
            })),
        };
    }

    //SK-10 korak 4: tipizirana konfiguracija sa popunjenim podrazumevanim vrednostima
    return { ok: true, config: result.data };
}