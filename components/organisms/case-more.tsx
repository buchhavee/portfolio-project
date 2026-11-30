import { ProjectCard } from "@/components/molecules/project-card";
import { type Project, projects } from "@/data/projects";

/** "Want to see more?" with the next two projects (Figma 17:728, mobile 17:914). */
export function CaseMore({ project }: { project: Project }) {
  const i = projects.indexOf(project);
  const next =
    project.next?.map((slug) => projects.find((p) => p.slug === slug)!) ?? [1, 2].map((n) => projects[(i + n) % projects.length]);

  return (
    <section className="flex flex-col gap-4 px-4 py-12 md:gap-12 md:px-6 md:pt-24 md:pb-32">
      <h2 className="text-h2">Want to see more?</h2>
      <div className="grid gap-4 md:grid-cols-6">
        {next.map((p) => (
          <ProjectCard key={p.slug} project={p} span={3} more />
        ))}
      </div>
    </section>
  );
}
