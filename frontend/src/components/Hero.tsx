function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-[80vh] flex-col justify-center"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <p className="mt-3 text-accent text-sm font-medium">
          Hello, I'm
        </p>

        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Yugesh.
        </h1>

        <p className="mt-4 text-2xl text-muted">
          Full-Stack Developer
        </p>

        <p className="mt-6 max-w-2xl text-muted leading-relaxed">
          I build web applications and enjoy turning ideas into practical,
          user-friendly experiences.
        </p>

        <p className="mt-4 text-sm text-muted">
          Focused on building clean, functional, and user-friendly web experiences.
        </p>

        <div className="mt-8 flex items-center gap-4">
          <a
            href="#projects"
            className="flex w-fit rounded-xl bg-accent px-6 py-3 font-medium text-background transition-all hover:-translate-y-1 hover:opacity-80"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="rounded-xl border border-border px-6 py-3 font-medium text-foreground transition-all hover:-translate-y-1 hover:border-accent hover:text-accent"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;

