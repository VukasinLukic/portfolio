import { useId, type InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    error?: string;
};

export default function Input({ label, error, id, className = "", ...rest }: Props) {
    //useId daje jedinstven id, pa label i poruka o gresci znaju kom polju pripadaju
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;

    return (
        <div className={`flex flex-col gap-1 ${className}`}>
            <label htmlFor={inputId} className="text-sm font-medium">
                {label}
            </label>
            <input
                id={inputId}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className="rounded-theme border border-text/20 bg-background px-3 py-2 text-text focus-visible:outline-2 focus-visible:outline-primary aria-invalid:border-red-600"
                {...rest}
            />
            {error && (
                <p id={errorId} className="text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}