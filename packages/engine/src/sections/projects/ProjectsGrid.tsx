import type { SectionProps } from "../../registry/types.ts";
import ProjectCard from "../../ui/ProjectCard.tsx";
import SectionShell from "../shared/SectionShell.tsx";
import { selectProjects } from "./selectProjects.ts";

export default function ProjectsGrid({ section, config }: SectionProps<"PROJECTS">) {
    const projects = selectProjects(config.projects, section.content.featuredOnly, section.content.limit);

    return (
        <SectionShell section={section}>
            {projects.length === 0 ? (
                <p className="text-text/70">No projects yet.</p>
            ) : (
                <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-6">
                    {projects.map((project, index) => (
                        <li key={index}>
                            <ProjectCard project={project} />
                        </li>
                    ))}
                </ul>
            )}
        </SectionShell>
    );
}