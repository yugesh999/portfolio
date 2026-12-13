"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const ids = ["about", "skills", "projects", "contact"];
      let current = "";

      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = id;
        }
      }

      // highlight Contact when you reach the bottom of the page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = "contact";
      }

      setActive(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass = (id: string) =>
    `py-1 transition-colors hover:text-white ${active === id ? "text-white" : ""
    }`;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background shadow-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-3 sm:px-6 md:h-16 md:flex-row md:justify-between md:py-0">
        {/* Logo */}
        <a href="#" className="text-lg font-semibold tracking-tight text-foreground md:text-xl">
          Yugesh <span className="text-muted">Maharjan</span>
          <span className="text-accent">.</span>
        </a>

        {/* Navigation links */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-muted md:gap-x-8 md:text-[15px]">
          <a href="#about" className={linkClass("about")}>
            About
          </a>

          <a href="#skills" className={linkClass("skills")}>
            Skills
          </a>

          <a href="#projects" className={linkClass("projects")}>
            Projects
          </a>

          <a href="#contact" className={linkClass("contact")}>
            Contact
          </a>

          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;