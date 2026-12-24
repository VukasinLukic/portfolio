import AboutSimple from "../sections/about/AboutSimple.tsx";
import AboutWithImage from "../sections/about/AboutWithImage.tsx";
import ContactCard from "../sections/contact/ContactCard.tsx";
import ContactSimple from "../sections/contact/ContactSimple.tsx";
import HeroAurora from "../sections/hero/HeroAurora.tsx";
import HeroCentered from "../sections/hero/HeroCentered.tsx";
import HeroSplit from "../sections/hero/HeroSplit.tsx";
import ProjectsBento from "../sections/projects/ProjectsBento.tsx";
import ProjectsGrid from "../sections/projects/ProjectsGrid.tsx";
import SkillsChips from "../sections/skills/SkillsChips.tsx";
import SkillsGrouped from "../sections/skills/SkillsGrouped.tsx";
import type { ComponentRegistry } from "./types.ts";

//komponente koje smo sami napisali; preuzete iz biblioteka dobijaju svoj izvor i licencu
const OWN = { source: "Fortfolio", license: "Project license" };

export const componentRegistry: ComponentRegistry = {
    HERO: {
        centered: { label: "Centered", ...OWN, component: HeroCentered },
        split: { label: "Split with photo", ...OWN, component: HeroSplit },
        aurora: { label: "Aurora background", ...OWN, component: HeroAurora },
    },
    ABOUT: {
        simple: { label: "Simple", ...OWN, component: AboutSimple },
        "with-image": { label: "With image", ...OWN, component: AboutWithImage },
    },
    PROJECTS: {
        grid: { label: "Grid", ...OWN, component: ProjectsGrid },
        bento: { label: "Bento", ...OWN, component: ProjectsBento },
    },
    SKILLS: {
        chips: { label: "Chips", ...OWN, component: SkillsChips },
        grouped: { label: "Grouped cards", ...OWN, component: SkillsGrouped },
    },
    CONTACT: {
        simple: { label: "Simple", ...OWN, component: ContactSimple },
        card: { label: "Card", ...OWN, component: ContactCard },
    },
};