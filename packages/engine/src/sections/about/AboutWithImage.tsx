import type { SectionProps } from "../../registry/types.ts";
import SectionShell from "../shared/SectionShell.tsx";

export default function AboutWithImage({ section, config }: SectionProps<"ABOUT">) {
    //ako sekcija nema svoju sliku, koristi se avatar iz profila
    const image = section.content.image ?? config.profile.avatar;

    return (
        <SectionShell section={section}>
            <div className={`grid items-center gap-6 @3xl:gap-10 ${image ? "@3xl:grid-cols-[2fr_3fr]" : "max-w-3xl"}`}>
                {image && (
                    <img
                        data-stagger
                        src={image}
                        alt={`Photo of ${config.profile.name}`}
                        loading="lazy"
                        className="aspect-[4/5] w-full rounded-theme object-cover"
                    />
                )}
                <p data-stagger className="text-lg leading-relaxed whitespace-pre-line">{section.content.text}</p>
            </div>
        </SectionShell>
    );
}