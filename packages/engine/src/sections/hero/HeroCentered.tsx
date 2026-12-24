import type { SectionProps } from "../../registry/types.ts";
import HeroIntro from "./HeroIntro.tsx";

export default function HeroCentered({ section, config }: SectionProps<"HERO">) {

    return (
        <section id={section.key} className="flex min-h-[clamp(22rem,60svh,44rem)] items-center">
            <div className="mx-auto max-w-4xl px-6 py-section text-center">
                <HeroIntro section={section} config={config} />
            </div>
        </section>
    );
}