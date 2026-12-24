import { z } from "zod";

const SAFE_PROTOCOLS = ["http:", "https:", "mailto:"];

function isSafeUrl(value: string): boolean {
    //URL parser sam prepoznaje protokol, pa ne moze da se zaobidje razmacima ili velikim slovima
    try {
        return SAFE_PROTOCOLS.includes(new URL(value).protocol);
    } catch {
        return false;
    }
}

export const linkUrlSchema = z
    .string()
    .trim()
    .max(500)
    .refine(isSafeUrl, "URL must start with http://, https:// or mailto:.");

export const hrefSchema = z
    .string()
    .trim()
    .max(500)
    .refine(
        (value) => (value.startsWith("#") ? /^#[a-z0-9-]+$/.test(value) : isSafeUrl(value)),
        "Link must be #section-key or start with http://, https:// or mailto:.",
    );

export const imageSchema = z
    .string()
    .trim()
    .max(500)
    .refine(
        (value) =>
            (/^\/assets\/[A-Za-z0-9._/-]+$/.test(value) && !value.includes("..")) ||
            value.startsWith("https://"),
        "Image must be a /assets/... path or an https:// URL.",
    );