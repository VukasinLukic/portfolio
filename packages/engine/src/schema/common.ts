import { z } from "zod";
// zod nam proverava tipove ... dok program radi , specificno ubacen zbog portfolio.json fajla. 
//koji mora da se kontrolise
export const sectionTypeSchema = z.enum(["HERO", "ABOUT", "PROJECTS", "SKILLS", "CONTACT"]);
export const animationSchema = z.enum(["NONE", "FADE", "FADE_UP", "STAGGER"]);
export const fontSchema = z.enum(["INTER", "SPACE_GROTESK", "PLAYFAIR", "JETBRAINS_MONO"]);
export const spacingSchema = z.enum(["COMPACT", "COMFORTABLE", "SPACIOUS"]);
export const motionSchema = z.enum(["NONE", "SUBTLE", "EXPRESSIVE"]);

export const hexColorSchema = z
  .string()
  .regex(/^#[0-9A-Fa-f]{6}$/, "Color must be in #RRGGBB format.");

export const slugSchema = z
  .string()
  .min(3, "Slug must be at least 3 characters.")
  .max(40, "Slug must be at most 40 characters.")
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Slug may contain only lowercase letters, digits and hyphens.");

export type SectionType = z.infer<typeof sectionTypeSchema>;
export type Animation = z.infer<typeof animationSchema>;
export type Font = z.infer<typeof fontSchema>;
export type Spacing = z.infer<typeof spacingSchema>;
export type Motion = z.infer<typeof motionSchema>;