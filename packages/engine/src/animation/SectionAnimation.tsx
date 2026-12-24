"use client";

import { stagger, useAnimate, useInView, useReducedMotion } from "motion/react";
import { useLayoutEffect, type ReactNode } from "react";
import type { Animation, Motion } from "../schema/common.ts";

type Props = {
    animation: Animation;
    intensity: Motion;
    children: ReactNode;
};

//intenzitet iz teme odredjuje koliko je pokret veliki i spor (FZ-11)
const INTENSITY: Record<Motion, { distance: number; duration: number; step: number }> = {
    NONE: { distance: 0, duration: 0, step: 0 },
    SUBTLE: { distance: 16, duration: 0.5, step: 0.18 },
    EXPRESSIVE: { distance: 48, duration: 0.8, step: 0.28 },
};

export default function SectionAnimation({ animation, intensity, children }: Props) {
    const [scope, animate] = useAnimate<HTMLDivElement>();
    //once: animira se samo prvi put kad sekcija udje u ekran
    const inView = useInView(scope, { once: true, margin: "0px 0px -15% 0px" });
    const reduceMotion = useReducedMotion();
    const enabled = animation !== "NONE" && intensity !== "NONE";

    //layout efekat: pocetno stanje je postavljeno pre iscrtavanja, da sadrzaj ne blesne pre animacije
    useLayoutEffect(() => {
        //smanjeno kretanje: CSS (motion-reduce) vec prikazuje sadrzaj, pa se ne animira nista
        if (!enabled || reduceMotion || !inView) return;
        const items = scope.current.querySelectorAll<HTMLElement>("[data-stagger], li:not(li li)");

        const { distance, duration, step } = INTENSITY[intensity];
        const y = animation === "FADE" ? 0 : distance;

        //STAGGER: delovi sekcije (naslov, tekst, slika) i stavke liste ulaze jedni za drugima; za jedan deo nema redosleda
        if (animation === "STAGGER" && items.length > 1) {
            //delovi koji cekaju svoj red ne smeju da se vide ni na trenutak pre pocetka
            items.forEach((item) => (item.style.opacity = "0"));
            animate(scope.current, { opacity: 1 }, { duration: 0 });
            animate(items, { opacity: [0, 1], y: [y, 0] }, { duration, delay: stagger(Math.min(step, 1 / items.length)), ease: "easeOut" });
            return;
        }
        animate(scope.current, { opacity: [0, 1], y: [y, 0] }, { duration, ease: "easeOut" });
    }, [enabled, inView, reduceMotion, animation, intensity, animate, scope]);

    // Prikazi staticki HTML i nove stavke liste i kada animacija nije pokrenuta.
    const hidden = enabled && !inView ? "motion-safe:[@media(scripting:enabled)]:opacity-0" : undefined;

    return (
        <div ref={scope} className={hidden}>
            {children}
        </div>
    );
}
