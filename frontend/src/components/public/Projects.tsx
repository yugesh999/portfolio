function Projects() {
  return (
    <section id="projects" className="min-h-[60vh]">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-3xl font-bold">
          Projects
        </h2>

        <p className="mt-6 max-w-2xl text-muted leading-relaxed">
          Here are some projects that demonstrate my learning and development journey.
        </p>

        <div className="mt-8 max-w-2xl rounded-xl border border-border bg-surface p-6">
          <h3 className="text-xl font-semibold">
            Sample Project
          </h3>

          <p className="mt-3 text-sm text-muted leading-relaxed">
            A sample web application built to demonstrate frontend and backend
            development skills.
          </p>
          <p className="mt-4 text-sm text-accent">
            React · Node.js · Express · PostgreSQL
          </p>
          <a
            href="#"
            className="mt-5 inline-block text-sm font-medium text-accent transition-colors hover:text-foreground"
          >
            View on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;