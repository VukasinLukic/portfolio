import type { SectionProps } from "../../registry/types.ts";
import SectionShell from "../shared/SectionShell.tsx";
import { PLATFORM_LABELS } from "./platforms.ts";

export default function ContactSimple({ section }: SectionProps<"CONTACT">) {
    const { email, links } = section.content;

    return (
        <SectionShell section={section}>
            {email && (
                //inline-block: pomeraj (transform) ne radi na inline elementu
                <a data-stagger href={`mailto:${email}`} className="inline-block font-heading text-[clamp(1.25rem,4cqw,3rem)] font-semibold tracking-tight text-primary underline-offset-4 hover:underline">
                    {email}
                </a>
            )}
            {links.length > 0 && (
                <ul className="flex flex-wrap gap-x-6 gap-y-3 not-first:mt-6">
                    {links.map((link, index) => (
                        <li key={index}>
                            <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-lg underline decoration-text/30 underline-offset-4 hover:text-primary">
                                {PLATFORM_LABELS[link.platform]}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </SectionShell>
    );
}