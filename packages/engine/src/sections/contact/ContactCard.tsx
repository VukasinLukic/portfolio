import type { SectionProps } from "../../registry/types.ts";
import Card from "../../ui/Card.tsx";
import SectionShell from "../shared/SectionShell.tsx";
import { PLATFORM_LABELS } from "./platforms.ts";

export default function ContactCard({ section }: SectionProps<"CONTACT">) {
    const { email, links } = section.content;

    return (
        <SectionShell section={section}>
            <Card className="flex flex-col items-center gap-6 text-center @3xl:p-12">
                {email && (
                    <a
                        data-stagger
                        href={`mailto:${email}`}
                        className="block max-w-full rounded-theme bg-primary px-4 py-3 font-medium text-background hover:opacity-90"
                    >
                        {email}
                    </a>
                )}
                {links.length > 0 && (
                    <ul className="flex flex-wrap justify-center gap-3">
                        {links.map((link, index) => (
                            <li key={index}>
                                <a
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex rounded-theme border border-text/20 px-4 py-2 hover:bg-text/5"
                                >
                                    {PLATFORM_LABELS[link.platform]}
                                </a>
                            </li>
                        ))}
                    </ul>
                )}
            </Card>
        </SectionShell>
    );
}