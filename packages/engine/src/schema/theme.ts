import { z } from "zod";
import { fontSchema, hexColorSchema, motionSchema, spacingSchema } from "./common.ts";

export const themeSchema = z.strictObject({
  preset: z.string().max(40).optional(),
  colors: z.strictObject({
    background: hexColorSchema,
    surface: hexColorSchema,
    text: hexColorSchema,
    primary: hexColorSchema,
    accent: hexColorSchema,
  }),
  fonts: z
    .strictObject({
      heading: fontSchema.default("INTER"),
      body: fontSchema.default("INTER"),
    })
    .default({ heading: "INTER", body: "INTER" }),
  radius: z.int().min(0).max(32).default(12),
  spacing: spacingSchema.default("COMFORTABLE"),
  motion: motionSchema.default("SUBTLE"),
  navVariant: z.enum(["top", "floating"]).default("top"),
});

export type Theme = z.infer<typeof themeSchema>;
