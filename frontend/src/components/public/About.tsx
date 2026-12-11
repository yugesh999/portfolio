function About() {
  return (
    <section
      id="about"
      className="flex min-h-[calc(100vh-4rem)] scroll-mt-16 items-center justify-center px-8"
    >
      <div className="w-full max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          About Me
        </h2>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          I'm learning full-stack web development and enjoy building practical web applications.
          I like learning new things and improving my coding skills.
        </p>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Currently exploring frontend development with Next.js, React, and Tailwind
          CSS, along with backend development using Node.js, Express, and PostgreSQL.
        </p>
      </div>
    </section>
  );
}

export default About;