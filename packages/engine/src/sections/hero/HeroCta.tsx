type Props = {
    label: string;
    href: string;
};

export default function HeroCta({ label, href }: Props) {
    return (
        <a
            href={href}
            className="inline-flex items-center rounded-theme bg-primary px-6 py-3 font-medium text-background transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
            {label}
        </a>
    );
}