import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "danger";
};

const VARIANT_CLASSES = {
    primary: "bg-primary text-background hover:opacity-90",
    secondary: "border border-text/20 bg-surface text-text hover:bg-text/5",
    danger: "bg-red-600 text-white hover:bg-red-700",
};

export default function Button({ variant = "primary", type = "button", className = "", ...rest }: Props) {
    return (
        <button
            type={type}
            className={`inline-flex items-center justify-center gap-2 rounded-theme px-4 py-2 font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${className}`}
            {...rest}
        />
    );
}