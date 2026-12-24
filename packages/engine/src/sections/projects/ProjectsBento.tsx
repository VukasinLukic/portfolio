import type { SectionProps } from "../../registry/types.ts";
import ProjectCard from "../../ui/ProjectCard.tsx";
import SectionShell from "../shared/SectionShell.tsx";
import { selectProjects } from "./selectProjects.ts";

//Ista fora kao grid samo drugaciji prikaz kao BENTO.

export default function ProjectsBento({ section, config }: SectionProps<"PROJECTS">) {
    const projects = selectProjects(config.projects, section.content.featuredOnly, section.content.limit);

    return (
        <SectionShell section={section}>
            {projects.length === 0 ? (
                <p className="text-text/70">No projects yet.</p>
            ) : (
                <ul className="grid gap-6 @3xl:grid-cols-3">
                    {projects.map((project, index) => (
                        <li key={index} className={index !== 0 ? "" : projects.length === 1
                            ? "@3xl:col-span-3"
                            : projects.length === 2 ? "@3xl:col-span-2" : "@3xl:col-span-2 @3xl:row-span-2"}>
                            <ProjectCard project={project} />
                        </li>
                    ))}
                </ul>
            )}
        </SectionShell>
    );
}