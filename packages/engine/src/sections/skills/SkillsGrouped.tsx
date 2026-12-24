import type { SectionProps } from "../../registry/types.ts";
import Card from "../../ui/Card.tsx";
import SectionShell from "../shared/SectionShell.tsx";

export default function SkillsGrouped({ section }: SectionProps<"SKILLS">) {
    return (
        <SectionShell section={section}>
            <div className="grid gap-6 @2xl:grid-cols-2 @5xl:grid-cols-3">
                {section.content.groups.map((group, index) => (
                    <Card key={index}>
                        <h3 className="font-heading text-xl font-semibold text-primary">{group.name}</h3>
                        <ul className="mt-4 flex flex-col gap-2">
                            {group.items.map((item, itemIndex) => (
                                <li key={itemIndex}>{item}</li>
                            ))}
                        </ul>
                    </Card>
                ))}
            </div>
        </SectionShell>
    );
}