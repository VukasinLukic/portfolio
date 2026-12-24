import type { SectionProps } from "../../registry/types.ts";
import SectionShell from "../shared/SectionShell.tsx";

export default function SkillsChips({ section }: SectionProps<"SKILLS">) {
    //sve vestine iz svih grupa u jednoj listi
    const skills = section.content.groups.flatMap((group) => group.items);

    return (
        <SectionShell section={section}>
            <ul className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                    <li key={index} className="rounded-full border border-primary/40 bg-primary/10 px-4 py-2">
                        {skill}
                    </li>
                ))}
            </ul>
        </SectionShell>
    );
}