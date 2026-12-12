"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentAdmin, logoutAdmin } from "@/lib/api/admin-auth";
import AdminSidebar from "@/components/admin/AdminSidebar";
import ConfirmDialog from "@/components/admin/ConfirmDialog";

export default function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [logoutError, setLogoutError] = useState("");
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;

    getCurrentAdmin()
      .then(() => {
        if (isMounted) setIsLoading(false);
      })
      .catch(() => {
        if (isMounted) router.replace("/admin/login");
      });

    return () => {
      isMounted = false;
    };
  }, [router]);

  const handleLogout = async () => {
    setLogoutError("");
    setIsLogoutConfirmOpen(false);

    try {
      await logoutAdmin();
      router.replace("/admin/login");
    } catch (error) {
      setLogoutError(
        error instanceof Error ? error.message : "Something went wrong."
      );
    }
  };

  if (isLoading) {
    return <p className="p-8 text-muted">Checking authentication...</p>;
  }

  return (
    <div className="flex min-h-screen flex-col bg-background md:flex-row">
      {/* Phone-only top bar with the menu button */}
      <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border bg-background px-4 py-3 md:hidden">
        <button
          onClick={() => setIsSidebarOpen(true)}
          aria-label="Open menu"
          className="rounded-lg p-2 text-foreground transition-colors hover:bg-surface"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <span className="text-lg font-semibold tracking-tight">
          Portfolio Admin<span className="text-accent">.</span>
        </span>
      </header>

      {/* Dark backdrop behind the open menu (phones only) */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <AdminSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onLogout={() => setIsLogoutConfirmOpen(true)}
      />

      <main className="min-w-0 flex-1 p-4 sm:p-6 md:p-8">
        {logoutError && (
          <p role="alert" className="mb-4 text-sm text-red-400 sm:text-base">
            {logoutError}
          </p>
        )}
        {children}
      </main>

      <ConfirmDialog
        isOpen={isLogoutConfirmOpen}
        title="Log out?"
        message="You will need to sign in again to access the admin panel."
        confirmLabel="Log out"
        onConfirm={handleLogout}
        onCancel={() => setIsLogoutConfirmOpen(false)}
      />
    </div>
  );
}