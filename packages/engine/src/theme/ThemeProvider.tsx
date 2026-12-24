import type { CSSProperties,ReactNode } from "react";
import type { Theme } from "../schema/theme";
import { themeToCssVariables } from "./tokens";

type Props={
    theme: Theme;
    children: ReactNode;
}

export default function ThemeProvider({theme,children}:Props){
//obavij ceo portfolio u div i na njega stavi css temu ... 
    return (
        <div
            style={themeToCssVariables(theme) as CSSProperties}
            className="min-h-screen bg-background font-body text-text"
        >{children}



        </div>

    );
}