function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-[calc(100vh-4rem)] scroll-mt-16 items-center justify-center px-8"
    >
      <div className="w-full max-w-2xl">
        <p className="text-sm font-medium text-accent sm:text-base">
          Hello, I'm
        </p>

        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Yugesh.
        </h1>

        <p className="mt-3 text-xl text-muted sm:text-2xl">
          Aspiring Full-Stack Developer
        </p>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          I'm learning to build web applications using modern frontend
          and backend technologies.
        </p>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          I enjoy exploring new technologies, solving problems, and improving
          my development skills through hands-on projects.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href="#projects"
            className="flex w-fit rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-background transition-all hover:-translate-y-1 hover:opacity-80 sm:px-6 sm:py-3 sm:text-base"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="rounded-xl border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-all hover:-translate-y-1 hover:border-accent hover:text-accent sm:px-6 sm:py-3 sm:text-base"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;