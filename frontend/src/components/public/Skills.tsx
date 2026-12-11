function Skills() {
  return (
    <section
      id="skills"
      className="flex min-h-[calc(100vh-4rem)] scroll-mt-16 items-center justify-center px-4 py-12 sm:px-6"
    >
      <div className="w-full max-w-2xl">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Skills & Technologies
        </h2>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Here are some of the technologies I'm currently learning and using to build
          web applications.
        </p>

        <div className="mt-8">
          <h3 className="text-base font-semibold sm:text-lg">
            Frontend
          </h3>
          <p className="mt-3 text-sm text-muted sm:text-base">
            HTML · CSS · JavaScript · React · Next.js · Tailwind CSS
          </p>
        </div>

        <div className="mt-6">
          <h3 className="text-base font-semibold sm:text-lg">
            Backend
          </h3>
          <p className="mt-3 text-sm text-muted sm:text-base">
            Node.js · Express · PostgreSQL
          </p>
        </div>

        <div className="mt-6">
          <h3 className="text-base font-semibold sm:text-lg">
            Tools
          </h3>
          <p className="mt-3 text-sm text-muted sm:text-base">
            Git · GitHub · VS Code
          </p>
        </div>
      </div>
    </section>
  );
}

export default Skills;
