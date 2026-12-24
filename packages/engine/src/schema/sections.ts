import { z } from "zod";
import { animationSchema, type SectionType } from "./common.ts";
import { hrefSchema, imageSchema, linkUrlSchema } from "./urls.ts";

//Tabela 8: imena varijanti su ovde kao obicni podaci, a komponente su u registru
export const SECTION_VARIANTS = {
    HERO: ["centered", "split", "aurora"],
    ABOUT: ["simple", "with-image"],
    PROJECTS: ["grid", "bento"],
    SKILLS: ["chips", "grouped"],
    CONTACT: ["simple", "card"],
} as const satisfies Record<SectionType, readonly string[]>;

export const CONTACT_PLATFORMS = [
    "github",
    "linkedin",
    "x",
    "instagram",
    "dribbble",
    "behance",
    "website",
    "tiktok",
    "pinterest",
    "huggingface",
    "figma",
    "spotify",
] as const;

const sectionKeySchema = z
    .string()
    .min(1)
    .max(40)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Key may contain only lowercase letters, digits and hyphens.");

//polja koja ima svaka sekcija, bez obzira na tip
const baseSection = {
    key: sectionKeySchema,
    enabled: z.boolean().default(true),
    animation: animationSchema.default("FADE_UP"),
    title: z.string().trim().max(60).optional(),
};

const heroSectionSchema = z.strictObject({
    ...baseSection,
    type: z.literal("HERO"),
    variant: z.enum(SECTION_VARIANTS.HERO),
    content: z.strictObject({
        heading: z.string().trim().min(1).max(100),
        subheading: z.string().trim().max(200).optional(),
        cta: z
            .strictObject({
                label: z.string().trim().min(1).max(40),
                href: hrefSchema,
            })
            .optional(),
    }),
});

const aboutSectionSchema = z.strictObject({
    ...baseSection,
    type: z.literal("ABOUT"),
    variant: z.enum(SECTION_VARIANTS.ABOUT),
    content: z.strictObject({
        text: z.string().trim().min(1).max(2000),
        image: imageSchema.optional(),
    }),
});

const projectsSectionSchema = z.strictObject({
    ...baseSection,
    type: z.literal("PROJECTS"),
    variant: z.enum(SECTION_VARIANTS.PROJECTS),
    content: z.strictObject({
        featuredOnly: z.boolean().default(false),
        limit: z.int().min(1).max(30).default(6),
    }),
});

const skillsSectionSchema = z.strictObject({
    ...baseSection,
    type: z.literal("SKILLS"),
    variant: z.enum(SECTION_VARIANTS.SKILLS),
    content: z.strictObject({
        groups: z
            .array(
                z.strictObject({
                    name: z.string().trim().min(1).max(40),
                    items: z.array(z.string().trim().min(1).max(40)).min(1).max(30),
                }),
            )
            .min(1)
            .max(10),
    }),
});

const contactSectionSchema = z.strictObject({
    ...baseSection,
    type: z.literal("CONTACT"),
    variant: z.enum(SECTION_VARIANTS.CONTACT),
    content: z.strictObject({
        email: z.email().max(254).optional(),
        links: z
            .array(
                z.strictObject({
                    platform: z.enum(CONTACT_PLATFORMS),
                    url: linkUrlSchema,
                }),
            )
            .max(10)
            .default([]),
    }),
});

//diskriminisana unija: Zod po polju type bira koju od pet sema da primeni
export const sectionSchema = z.discriminatedUnion("type", [
    heroSectionSchema,
    aboutSectionSchema,
    projectsSectionSchema,
    skillsSectionSchema,
    contactSectionSchema,
]);

export type Section = z.infer<typeof sectionSchema>;
export type ContactPlatform = (typeof CONTACT_PLATFORMS)[number];