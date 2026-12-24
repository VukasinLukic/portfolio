"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

type Props = {
    open: boolean;
    title: string;
    onClose: () => void;
    children: ReactNode;
};

export default function Modal({ open, title, onClose, children }: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    //React ne moze da otvori <dialog> atributom, pa ga otvaramo i zatvaramo kroz DOM
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            //close stize i kad roditelj sam zatvori prozor; onClose ide samo kad ga je korisnik zatvorio (Esc)
            onClose={() => {
                if (open) onClose();
            }}
            className="m-auto w-full max-w-md rounded-theme bg-surface p-6 text-text backdrop:bg-black/50"
        >
            <h2 id={titleId} className="font-heading text-xl font-semibold">
                {title}
            </h2>
            <div className="mt-4">{children}</div>
        </dialog>
    );
}