import type { Theme } from "../schema/theme.ts";

type ThemePreset = {
    label: string;
    colors: Theme["colors"];
    fonts: Theme["fonts"];
};

//FZ-05 i FZ-10: pocetne teme; preset je samo polazna vrednost, korisnik posle menja boje i fontove
export const THEME_PRESETS = {
    light: {
        label: "Light",
        colors: { background: "#FFFFFF", surface: "#F4F4F5", text: "#18181B", primary: "#2F4FD8", accent: "#C2410C" },
        fonts: { heading: "INTER", body: "INTER" },
    },
    dark: {
        label: "Dark",
        colors: { background: "#0B0B0F", surface: "#17171D", text: "#F4F4F5", primary: "#8B9CFF", accent: "#FFB86B" },
        fonts: { heading: "SPACE_GROTESK", body: "INTER" },
    },
    lime: {
        label: "Lime",
        colors: { background: "#101010", surface: "#1A1A1A", text: "#FFFFFF", primary: "#C3FF50", accent: "#C3FF50" },
        fonts: { heading: "SPACE_GROTESK", body: "INTER" },
    },
    editorial: {
        label: "Editorial",
        colors: { background: "#FBF8F3", surface: "#F1ECE2", text: "#1F1B16", primary: "#9C2F1F", accent: "#3A5A40" },
        fonts: { heading: "PLAYFAIR", body: "INTER" },
    },
} satisfies Record<string, ThemePreset>;

export type ThemePresetKey = keyof typeof THEME_PRESETS;
