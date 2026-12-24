import type { ComponentType } from "react";
import SectionAnimation from "../animation/SectionAnimation.tsx";
import { componentRegistry } from "../registry/registry.ts";
import type { PortfolioConfig } from "../schema/config.ts";
import type { Section } from "../schema/sections.ts";
import { selectProjects } from "../sections/projects/selectProjects.ts";
import Nav from "../sections/nav/Nav.tsx";
import ThemeProvider from "../theme/ThemeProvider.tsx";
import MissingSection from "./MissingSection.tsx";

type Props = {
    config: PortfolioConfig;
};

type AnySectionComponent = ComponentType<{ section: Section; config: PortfolioConfig }>;

function findComponent(section: Section): AnySectionComponent | undefined {
    //TS ne moze da poveze tip i varijantu iz iste sekcije, pa ovde gledamo registar kao obicnu mapu
    const variants = componentRegistry[section.type] as Record<string, { component: AnySectionComponent } | undefined>;
    return variants[section.variant]?.component;
}

export default function PortfolioRenderer({ config }: Props) {
    const sections = config.sections.filter((section) => {
        if (!section.enabled) return false;
        switch (section.type) {
            case "CONTACT":
                return !!section.content.email || section.content.links.length > 0;
            case "PROJECTS":
                return selectProjects(config.projects, section.content.featuredOnly, section.content.limit).length > 0;
            case "ABOUT":
                return !["Write a few words about yourself.", "Write a few sentences about yourself."].includes(section.content.text);
            default:
                return true;
        }
    });

    const visibleConfig = { ...config, sections };
    return (
        <ThemeProvider theme={config.theme}>
            <Nav config={visibleConfig} />
            {/* @container: sekcije se prilagodjavaju sirini okvira, pa radi i mobilni pregled u editoru */}
            <main className="@container wrap-anywhere [&_section]:scroll-mt-28">
                {sections.map((section) => {
                    const Component = findComponent(section);
                    if (!Component) return <MissingSection key={section.key} section={section} />;
                    return (
                        <SectionAnimation key={section.key} animation={section.animation} intensity={config.theme.motion}>
                            <Component section={section} config={visibleConfig} />
                        </SectionAnimation>
                    );
                })}
            </main>
        </ThemeProvider>
    );
}