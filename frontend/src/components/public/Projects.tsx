import { getProjects, type Project } from "@/lib/api/projects";

async function Projects() {
  let projects: Project[] = [];

  try {
    const response = await getProjects();
    projects = response.data;
  } catch (error) {
    console.error("Failed to fetch projects:", error);
  }

  return (
    <section
      id="projects"
      className="flex min-h-[calc(100vh-4rem)] scroll-mt-16 items-center justify-center px-4 py-12 sm:px-6"
    >
      <div className="w-full max-w-2xl">
        <h2 className="text-3xl font-bold">
          Projects
        </h2>

        <p className="mt-6 text-muted leading-relaxed">
          Here are some projects I'm currently working on.
        </p>

        <div className="mt-8 space-y-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-xl border border-border bg-surface p-6"
            >
              <h3 className="text-xl font-semibold">
                {project.title}
              </h3>

              <p className="mt-3 text-sm text-muted leading-relaxed">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-4">
                {project.github_url && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-accent transition-colors hover:text-foreground"
                  >
                    GitHub →
                  </a>
                )}

                {project.live_url && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-accent transition-colors hover:text-foreground"
                  >
                    Live Demo →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
