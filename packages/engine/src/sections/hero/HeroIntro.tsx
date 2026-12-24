import type { SectionProps } from "../../registry/types.ts";
import HeroCta from "./HeroCta.tsx";

export default function HeroIntro({ section, config }: SectionProps<"HERO">) {
    const { heading, subheading, cta } = section.content;
    const { headline, location } = config.profile;
    const work = config.sections.find((item) => item.type === "PROJECTS");
    const action = cta ?? (work && { label: "View projects", href: `#${work.key}` });
    const validTarget = action && (!action.href.startsWith("#") ||
        config.sections.some((item) => `#${item.key}` === action.href));
    const byline = [headline !== subheading && headline, location].filter(Boolean).join(" · ");

    return (
        <div className="min-w-0">
            {byline && <p data-stagger className="mb-5 text-sm font-medium tracking-wide text-text/80">{byline}</p>}
            <h1 data-stagger className="font-heading text-[clamp(2.6rem,8cqw,5.75rem)] leading-[1.04] font-bold tracking-[-0.045em] text-balance">
                {heading}
            </h1>
            {subheading && <p data-stagger className="mt-5 text-lg text-balance text-text/80 @3xl:text-xl">{subheading}</p>}
            {validTarget && <div data-stagger className="mt-8"><HeroCta label={action.label} href={action.href} /></div>}
        </div>
    );
}
