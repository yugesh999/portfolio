import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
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
                className="rounded-xl border border-border px-6 py-3 font-medium text-foreground transition-all hover:-translate-y-1 hover:border-accent hover:text-accent"              >
                Contact Me
              </a>
            </div>
          </div>
        </section>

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

        <section
          id="skills"
          className="min-h-[60vh]"
        >
          <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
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

        <section id="projects" className="min-h-[60vh]">
          <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
            <h2 className="text-3xl font-bold">
              Projects
            </h2>

            <p className="mt-6 max-w-2xl text-muted leading-relaxed">
              Here are some projects that demonstrate my learning and development journey.
            </p>

            <div className="mt-8 rounded-xl border border-border bg-surface p-6">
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

        <section id="contact" className="min-h-[60vh]">
          <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
            <h2 className="text-3xl font-bold">
              Get In Touch
            </h2>

            <p className="mt-6 max-w-xl text-muted leading-relaxed">
              Have a question, an opportunity, or just want to connect? Feel free to reach
              out. I'd be happy to hear from you.
            </p>

            <form className="mt-8 max-w-xl">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium">
                  Name
                </label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your name"
                  required
                  className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-foreground outline-none focus:border-accent"
                />
              </div>

              <div className="mt-6">
                <label htmlFor="email" className="mb-2 block text-sm font-medium">
                  Email
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your email address"
                  required
                  className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-foreground outline-none focus:border-accent"
                />
              </div>

              <div className="mt-6">
                <label htmlFor="subject" className="mb-2 block text-sm font-medium">
                  Subject <span className="text-muted">(Optional)</span>
                </label>

                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="What's this about?"
                  className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-foreground outline-none focus:border-accent"
                />
              </div>

              <div className="mt-6">
                <label htmlFor="message" className="mb-2 block text-sm font-medium">
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Write your message..."
                  required
                  className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-foreground outline-none focus:border-accent"
                />
              </div>

              <button
                type="submit"
                className="mt-6 rounded-xl bg-accent px-6 py-3 font-medium text-background transition-all hover:-translate-y-1 hover:opacity-80"
              >
                Send Message
              </button>
            </form>
          </div>
        </section>

      </main>
    </>
  );
}
