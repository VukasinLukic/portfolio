import type { Font, Spacing } from "../schema/common.ts";
import type { Theme } from "../schema/theme.ts";

//aplikacija ucitava fontove preko next/font i definise
//  ove CSS promenljive na <html>
export const FONT_STACKS: Record<Font, string> = {
    INTER: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
    SPACE_GROTESK: "var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif",
    PLAYFAIR: "var(--font-playfair), ui-serif, Georgia, serif",
    JETBRAINS_MONO: "var(--font-jetbrains-mono), ui-monospace, monospace",
};

export const SECTION_SPACING: Record<Spacing, string> = {
    COMPACT: "3rem",
    COMFORTABLE: "5rem",
    SPACIOUS: "8rem",
};

export function themeToCssVariables(theme: Theme): Record<string, string> {
    return {
        "--color-background": theme.colors.background,
        "--color-surface": theme.colors.surface,
        "--color-text": theme.colors.text,
        "--color-primary": theme.colors.primary,
        "--color-accent": theme.colors.accent,
        "--font-heading": FONT_STACKS[theme.fonts.heading],
        "--font-body": FONT_STACKS[theme.fonts.body],
        "--radius-theme": `${theme.radius}px`,
        "--spacing-section": SECTION_SPACING[theme.spacing],
    };
}