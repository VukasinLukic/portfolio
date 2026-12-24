import type { ComponentType } from "react";
import type { SectionType } from "../schema/common.ts";
import type { PortfolioConfig } from "../schema/config.ts";
import type { Section, SECTION_VARIANTS } from "../schema/sections.ts";

//iz unije svih sekcija izdvaja samo sekciju jednog tipa, npr. samo HERO
export type SectionOfType<T extends SectionType> = Extract<Section, { type: T }>;

export type SectionProps<T extends SectionType> = {
    section: SectionOfType<T>;
    config: PortfolioConfig;
};

export type RegistryEntry<T extends SectionType> = {
    label: string;
    source: string;
    license: string;
    component: ComponentType<SectionProps<T>>;
};

type VariantOf<T extends SectionType> = (typeof SECTION_VARIANTS)[T][number];

//za svaki tip sekcije mora postojati unos za svaku njegovu varijantu iz seme
export type ComponentRegistry = {
    [T in SectionType]: Record<VariantOf<T>, RegistryEntry<T>>;
};