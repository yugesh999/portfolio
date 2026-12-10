import Link from "next/link";

type AdminSidebarProps = {
  onLogout: () => void;
};

export default function AdminSidebar({ onLogout }: AdminSidebarProps) {
  return (
    <aside className="flex min-h-screen w-64 border-r border-border flex-col  bg-surface p-6">
      <h2 className="mb-10 text-xl font-semibold tracking-tight text-foreground">
        Portfolio Admin
      </h2>

      <nav className="flex flex-1 flex-col gap-2">
        <Link
          href="/admin/dashboard"
          className="rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-background hover:text-foreground"
        >
          Dashboard
        </Link>

        <Link
          href="/admin/projects"
          className="rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-background hover:text-foreground"
        >
          Projects
        </Link>

        <Link
          href="/admin/messages"
          className="rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-background hover:text-foreground"
        >
          Contact Messages
        </Link>

        <button
          onClick={onLogout}
          className="mt-auto w-full rounded-lg px-3 py-2 text-left text-sm text-muted transition hover:bg-background hover:text-foreground"
        >
          Logout
        </button>
      </nav>

    </aside>
  );
}