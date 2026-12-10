function About() {
  return (
    <section
      id="about"
      className="min-h-[60vh]"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-3xl font-bold">
          About Me
        </h2>

        <p className="mt-6 max-w-2xl text-muted leading-relaxed">
          I'm a developer who enjoys learning new technologies and building practical
          web applications. I focus on writing clean code and understanding how things
          work under the hood.
        </p>

        <p className="mt-4 max-w-2xl text-sm text-muted">
          Currently exploring frontend development with Next.js, React, and Tailwind
          CSS, along with backend development using Node.js, Express, and PostgreSQL.
        </p>
      </div>
    </section>
  );
}

export default About;