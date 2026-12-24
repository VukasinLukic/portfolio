import type { SectionProps } from "../../registry/types.ts";
import SectionShell from "../shared/SectionShell.tsx";

export default function AboutSimple({ section }: SectionProps<"ABOUT">) {
    return (
        <SectionShell section={section}>
            <p data-stagger className="max-w-[62ch] text-lg leading-relaxed whitespace-pre-line @3xl:text-2xl">{section.content.text}</p>
        </SectionShell>
    );
}