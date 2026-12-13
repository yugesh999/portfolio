"use client";

export default function ThemeToggle() {
  const handleToggle = () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "mono" ? "purple" : "mono";

    root.setAttribute("data-theme", next);

    try {
      localStorage.setItem("theme", next);
    } catch {
      // storage unavailable: the theme still changes, it just isn't remembered
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Switch theme"
      title="Switch theme"
      className="rounded-lg p-1.5 text-muted transition-colors hover:text-white"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
      </svg>
    </button>
  );
}