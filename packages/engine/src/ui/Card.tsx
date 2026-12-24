import type { HTMLAttributes } from "react";
type Props=HTMLAttributes<HTMLDivElement>;
export default function Card({className="",...rest}:Props){
    return <div className={`rounded-theme border border-text/10 bg-surface p-6 ${className}`} {...rest} />;

}