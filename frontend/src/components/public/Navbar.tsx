function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background shadow-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-4 sm:px-6 md:flex-row md:justify-between md:py-5">
        {/* Logo */}
        <a href="#" className="text-xl font-semibold text-foreground">
          Yugesh <span className="text-muted">Maharjan</span>
          <span className="text-accent">.</span>
        </a>

        {/* Navigation links */}
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm text-muted md:gap-8">
          <a href="#about" className="transition-colors hover:text-accent">
            About
          </a>

          <a href="#skills" className="transition-colors hover:text-accent">
            Skills
          </a>

          <a href="#projects" className="transition-colors hover:text-accent">
            Projects
          </a>

          <a href="#contact" className="transition-colors hover:text-accent">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
