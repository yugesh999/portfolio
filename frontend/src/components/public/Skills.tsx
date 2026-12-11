function Skills() {
  return (
    <section
      id="skills"
      className="flex min-h-[calc(100vh-4rem)] scroll-mt-16 items-center justify-center px-4 py-12 sm:px-6"
    >
      <div className="w-full max-w-2xl">
        <h2 className="text-3xl font-bold">
          Skills & Technologies
        </h2>

        <p className="mt-6 max-w-2xl text-muted leading-relaxed">
          Here are some of the technologies I'm currently learning and using to build
          web applications.
        </p>

        <div className="mt-8">
          <h3 className="text-lg font-semibold">
            Frontend
          </h3>
          <p className="mt-3 text-muted">
            HTML · CSS · JavaScript · React · Next.js · Tailwind CSS
          </p>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold">
            Backend
          </h3>
          <p className="mt-3 text-muted">
            Node.js · Express · PostgreSQL
          </p>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold">
            Tools
          </h3>
          <p className="mt-3 text-muted">
            Git · GitHub · VS Code
          </p>
        </div>

      </div>
    </section>
  );
}

export default Skills;