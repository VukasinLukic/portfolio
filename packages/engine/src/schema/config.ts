import { z } from "zod";
import { slugSchema, type SectionType } from "./common.ts";
import { sectionSchema } from "./sections.ts";
import { themeSchema } from "./theme.ts";
import { imageSchema, linkUrlSchema } from "./urls.ts";

export const SCHEMA_VERSION = 1;

//SK-07 2a: ovi tipovi smeju da postoje samo jednom; isto pravilo koriste sema i editor
export const SINGLE_SECTION_TYPES: SectionType[] = ["HERO", "CONTACT"];

const metaSchema = z.strictObject({
    slug: slugSchema,
    title: z.string().trim().min(1).max(70),
});

const profileSchema = z.strictObject({
    name: z.string().trim().min(1).max(80),
    headline: z.string().trim().max(120).optional(),
    bio: z.string().trim().max(1000).optional(),
    avatar: imageSchema.optional(),
    location: z.string().trim().max(80).optional(),
    email: z.email().max(254).optional(),
});

const projectSchema = z.strictObject({
    //Tabela 7: id koristi samo alat, da pri cuvanju nacrta prepozna postojeci projekat iz biblioteke
    id: z.uuid().optional(),
    title: z.string().trim().min(1).max(80),
    description: z.string().trim().max(500).optional(),
    image: imageSchema.optional(),
    tags: z.array(z.string().trim().min(1).max(30)).max(10).default([]),
    links: z
        .strictObject({
            repo: linkUrlSchema.optional(),
            live: linkUrlSchema.optional(),
        })
        .default({}),
    featured: z.boolean().default(false),
});

export const portfolioConfigSchema = z
    .strictObject({
        schemaVersion: z.literal(SCHEMA_VERSION),
        meta: metaSchema,
        profile: profileSchema,
        theme: themeSchema,
        sections: z.array(sectionSchema).min(1).max(12),
        projects: z.array(projectSchema).max(30).default([]),
    })
    .superRefine((config, ctx) => {
        //kljuc sekcije je sidro u URL-u (#projects), pa mora biti jedinstven
        const seen = new Set<string>();
        const seenTypes = new Set<SectionType>();
        config.sections.forEach((section, index) => {
            if (SINGLE_SECTION_TYPES.includes(section.type) && seenTypes.has(section.type)) {
                ctx.addIssue({
                    code: "custom",
                    message: `Only one ${section.type} section is allowed.`,
                    path: ["sections", index, "type"],
                });
            }
            seenTypes.add(section.type);
            if (seen.has(section.key)) {
                ctx.addIssue({
                    code: "custom",
                    message: `Duplicate section key "${section.key}".`,
                    path: ["sections", index, "key"],
                });
            }
            seen.add(section.key);
        });
    });

export type PortfolioConfig = z.infer<typeof portfolioConfigSchema>;
export type Profile = PortfolioConfig["profile"];
export type Project = PortfolioConfig["projects"][number];

//FZ-15, SK-13: izvoz za sajt ne sadrzi identifikatore iz baze, pa se id projekata uklanja
export function toExportConfig(config: PortfolioConfig): PortfolioConfig {
    return {
        ...config,
        projects: config.projects.map(({ id: _id, ...project }) => project),
    };
}