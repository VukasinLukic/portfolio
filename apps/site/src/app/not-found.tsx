import Link from "next/link";
import { ThemeProvider } from "@fortfolio/engine";
import { loadSiteConfig } from "../lib/SiteConfigLoader.ts";

const config = loadSiteConfig();

//SK-01 alternativni tok 2a: staticka 404 stranica sa linkom ka pocetnoj, u temi portfolija
export default function NotFound() {
    return (
        <ThemeProvider theme={config.theme}>
            <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
                <h1 className="font-heading text-6xl font-bold text-primary">404</h1>
                <p className="text-lg">This page does not exist.</p>
                <Link href="/" className="rounded-theme bg-primary px-6 py-3 font-medium text-background hover:opacity-90">
                    Back to home
                </Link>
            </main>
        </ThemeProvider>
    );
}
