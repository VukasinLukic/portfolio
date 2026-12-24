import type { PortfolioConfig } from "../../schema/config.ts";

type Props = {
    config: PortfolioConfig;
};

//izgled navigacije zavisi od teme
const NAV_STYLES = {
    top: "sticky top-0 z-40 border-b border-text/10 bg-background/80 backdrop-blur",
    floating: "fixed inset-x-4 top-4 z-40 mx-auto max-w-3xl rounded-theme border border-text/10 bg-surface/80 backdrop-blur",
};

export default function Nav({ config }: Props) {
    
    const items = config.sections.filter((section) => section.enabled && section.title);

    return (
        <header className={`@container ${NAV_STYLES[config.theme.navVariant]}`}>
            <nav aria-label="Main" className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-3 @xl:flex-row @xl:items-center @xl:gap-6 @xl:px-6">
                <a href="#" className="min-w-0 wrap-anywhere font-heading font-bold">
                    {config.profile.name}
                </a>
                <ul className="flex min-w-0 flex-wrap gap-x-4 gap-y-2 text-sm @xl:ml-auto">
                    {items.map((section) => (
                        <li key={section.key}>
                            <a href={`#${section.key}`} className="wrap-anywhere hover:text-primary">
                                {section.title}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}