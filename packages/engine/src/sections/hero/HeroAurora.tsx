import type { SectionProps } from "../../registry/types.ts";
import HeroIntro from "./HeroIntro.tsx";

export default function HeroAurora({ section, config }: SectionProps<"HERO">) {

    return (
        <section id={section.key} className="relative isolate flex min-h-[clamp(22rem,60svh,44rem)] items-center overflow-hidden">
            <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 ${config.theme.motion === "NONE" ? "[&>div]:animate-none" : ""}`}>
                <div className="absolute -top-1/3 -right-[8%] size-[68cqw] animate-aurora rounded-full bg-primary/30 blur-3xl motion-reduce:animate-none" />
                <div className="absolute -left-[10%] -bottom-1/3 size-[50cqw] animate-aurora rounded-full bg-accent/30 blur-3xl [animation-delay:-7s] motion-reduce:animate-none" />
            </div>
            <div className="mx-auto max-w-4xl px-6 py-section text-center">
                <HeroIntro section={section} config={config} />
            </div>
        </section>
    );
}