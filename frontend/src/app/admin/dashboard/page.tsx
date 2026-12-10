"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getCurrentAdmin,
  logoutAdmin,
} from "@/lib/api/admin-auth";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminDashboardPage() {
  const router = useRouter();

  const [adminEmail, setAdminEmail] = useState("");

  const [isLoading, setIsLoading] = useState(true);

  const [logoutError, setLogoutError] = useState("");

  const handleLogout = async () => {
    setLogoutError("");

    try {
      await logoutAdmin();
      router.replace("/admin/login");
    } catch (error) {
      if (error instanceof Error) {
        setLogoutError(error.message);
      } else {
        setLogoutError("Something went wrong. Please try again.");
      }
    }
  };

  useEffect(() => {
    let isMounted = true;

    const checkAuthentication = async () => {
      try {
        const response = await getCurrentAdmin();
        if (isMounted) {
          setAdminEmail(response.admin.email);
          setIsLoading(false);
        }
      } catch {
        if (isMounted) {
          router.replace("/admin/login");
        }
      }
    };
    checkAuthentication();

    return () => {
      isMounted = false;
    };
  }, [router]);
  if (isLoading) {
    return <p>Checking authentication...</p>;
  }

  return (
    <main className="flex min-h-screen bg-background">
      <AdminSidebar onLogout={handleLogout} />

      <section className="flex-1 p-8">
        <h1 className="text-2xl font-semibold text-foreground">
          Admin Dashboard
        </h1>
        <p className="mt-2 text-sm text-muted">
          Welcome back, {adminEmail}
        </p>
      </section>


      {logoutError && (
        <p role="alert" className="mt-4 text-sm text-red-400">
          {logoutError}
        </p>
      )}
    </main>
  );
}