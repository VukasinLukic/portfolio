//spaja Tailwind klase; prima stringove i objekte { "klasa": uslov }, preskace prazne vrednosti
//zamena za shadcn cn (clsx + tailwind-merge), bez dodatnih zavisnosti
type ClassValue = string | number | null | undefined | false | Record<string, unknown>;

export function cn(...inputs: ClassValue[]): string {
    const classes: string[] = [];
    for (const input of inputs) {
        if (!input) continue;
        if (typeof input === "object") {
            for (const [name, active] of Object.entries(input)) {
                if (active) classes.push(name);
            }
        } else {
            classes.push(String(input));
        }
    }
    return classes.join(" ");
}
