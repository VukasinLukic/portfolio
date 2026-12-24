import type { SectionProps } from "../../registry/types.ts";
import HeroIntro from "./HeroIntro.tsx";

export default function HeroSplit({ section, config }: SectionProps<"HERO">) {
    const { name, avatar } = config.profile;

    return (
        <section id={section.key} className="flex min-h-[clamp(22rem,60svh,44rem)] items-center">
            <div className="mx-auto grid max-w-5xl items-center gap-8 px-6 py-section @3xl:grid-cols-2">
                <HeroIntro section={section} config={config} />
                {avatar ? (
                    <img data-stagger src={avatar} alt={`Photo of ${name}`} className="mx-auto aspect-square w-full max-w-sm rounded-theme object-cover" />
                ) : (
                    <div
                        data-stagger
                        aria-hidden="true"
                        className="mx-auto flex aspect-square max-w-sm w-full items-center justify-center rounded-theme bg-surface font-heading text-8xl font-bold text-primary"
                    >
                        {name.charAt(0)}
                    </div>
                )}
            </div>
        </section>
    );
}