"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type AdminSidebarProps = {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
};

const baseClass =
  "rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-background hover:text-white md:text-[15px]";

export default function AdminSidebar({
  isOpen,
  onClose,
  onLogout,
}: AdminSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const linkClass = (href: string) =>
    `${baseClass} ${isActive(href) ? "bg-background text-white" : "text-muted"
    }`;

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-surface p-6 transition-transform duration-200 md:static md:min-h-screen md:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
    >
      <div className="mb-10 flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight text-foreground md:text-xl">
          Portfolio Admin<span className="text-accent">.</span>
        </h2>

        <button
          onClick={onClose}
          aria-label="Close menu"
          className="rounded-lg px-2 py-1 text-muted transition-colors hover:text-white md:hidden"
        >
          ✕
        </button>
      </div>

      <nav className="flex flex-1 flex-col gap-2">
        <Link
          href="/admin/dashboard"
          onClick={onClose}
          aria-current={isActive("/admin/dashboard") ? "page" : undefined}
          className={linkClass("/admin/dashboard")}
        >
          Dashboard
        </Link>

        <Link
          href="/admin/projects"
          onClick={onClose}
          aria-current={isActive("/admin/projects") ? "page" : undefined}
          className={linkClass("/admin/projects")}
        >
          Projects
        </Link>

        <Link
          href="/admin/messages"
          onClick={onClose}
          aria-current={isActive("/admin/messages") ? "page" : undefined}
          className={linkClass("/admin/messages")}
        >
          Contact Messages
        </Link>

        <button
          onClick={() => {
            onClose();
            onLogout();
          }}
          className={`mt-auto w-full text-left text-muted ${baseClass}`}
        >
          Logout
        </button>
      </nav>
    </aside>
  );
}