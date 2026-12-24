import type { Project } from "../../schema/config.ts";

export function selectProjects(projects: Project[], featuredOnly: boolean, limit: number): Project[] {
    const filtered = featuredOnly ? projects.filter((project) => project.featured) : projects;
    return filtered.slice(0, limit);
}