import type { ReactNode } from "react";
import type { Section } from "../../schema/sections.ts";

type Props = {
    section: Section;
    children: ReactNode;
};

export default function SectionShell({ section, children }: Props) {
    //id je kljuc sekcije, pa link #projects vodi bas ovde
    return (
        <section id={section.key} className="scroll-mt-20">
            <div className="mx-auto max-w-5xl border-t border-text/15 px-6 py-[min(var(--spacing-section),10cqw)]">
                {section.title && (
                    <h2 data-stagger className="mb-6 font-heading text-3xl font-bold tracking-tight @3xl:mb-9 @3xl:text-4xl">{section.title}</h2>
                )}
                {children}
            </div>
        </section>
    );
}