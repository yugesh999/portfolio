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
        <h2 className="text-2xl font-bold sm:text-3xl">
          Projects
        </h2>

        <p className="mt-6 text-sm leading-relaxed text-muted sm:text-base">
          Here are some projects I'm currently working on.
        </p>

        <div className="mt-8 space-y-4 sm:space-y-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-xl border border-border bg-surface p-4 sm:p-6"
            >
              <h3 className="text-lg font-semibold sm:text-xl">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-3">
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
