import type { Project } from "../schema/config.ts";

type Props = {
    project: Project;
};

export default function ProjectCard({ project }: Props) {
    return (
        <article className="@container h-full overflow-hidden rounded-theme border border-text/15 bg-surface">
            <div className={project.image ? "grid h-full @2xl:grid-cols-2" : "h-full"}>
                {project.image && (
                    <img
                        src={project.image}
                        alt={`Screenshot of ${project.title}`}
                        loading="lazy"
                        className="aspect-video w-full object-cover @2xl:h-full"
                    />
                )}
                <div className="flex h-full flex-col gap-3 p-6 @2xl:p-8">
                    {project.featured && <span className="text-xs font-medium tracking-widest uppercase text-text/70">Featured</span>}
                    <h3 className="font-heading text-2xl leading-tight font-semibold tracking-tight @2xl:text-3xl">{project.title}</h3>
                    {project.description && <p className="text-text/80">{project.description}</p>}
                    {project.tags.length > 0 && (
                        <ul className="flex flex-wrap gap-2">
                            {project.tags.map((tag) => (
                                <li key={tag} className="rounded-theme bg-text/5 px-2 py-1 text-xs">
                                    {tag}
                                </li>
                            ))}
                        </ul>
                    )}
                    {(project.links.repo || project.links.live) && <div className="mt-auto flex flex-wrap gap-4 pt-4 font-medium">
                        {project.links.repo && (
                            <a
                                href={project.links.repo}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} source code`}
                                className="text-primary underline-offset-4 hover:underline"
                            >
                                Code
                            </a>
                        )}
                        {project.links.live && (
                            <a
                                href={project.links.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View project: ${project.title}`}
                                className="text-primary underline-offset-4 hover:underline"
                            >
                                View project
                            </a>
                        )}
                    </div>}
                </div>
            </div>
        </article>
    );
}