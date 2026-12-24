import type { Section } from "../schema/sections";
type Props={

    section:Section
}

export default function MissingSection({section}:Props){

    return (
    <div role="alert" className="mx-auto my-8 max-w-5xl rounded-theme border-2 border-dashed border-red-500 p-6 text-red-500">
            Unknown section: {section.type} / {section.variant}
        </div>
        )

}