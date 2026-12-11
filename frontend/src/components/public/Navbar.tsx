function Navbar() {
  return (
    <nav className="sticky top-0 z-50 shadow-md w-full border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a href="#home" className="text-xl font-semibold text-foreground">
          Yugesh <span className="text-muted">Maharjan</span><span className="text-accent">.</span>
        </a>

        <div className="flex gap-8 text-sm text-muted">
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