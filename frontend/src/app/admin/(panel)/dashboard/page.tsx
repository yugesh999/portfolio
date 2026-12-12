"use client";

import { useEffect, useState } from "react";
import StatsCard from "@/components/admin/StatsCard";
import { getProjects } from "@/lib/api/projects";
import { getContactMessages } from "@/lib/api/contact-messages";

export default function AdminDashboardPage() {
  const [projectCount, setProjectCount] = useState<number | null>(null);
  const [messageCount, setMessageCount] = useState<number | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getProjects(), getContactMessages()])
      .then(([projectsRes, messagesRes]) => {
        setProjectCount(projectsRes.data.length);
        setMessageCount(messagesRes.data.length);
      })
      .catch((err) =>
        setError(
          err instanceof Error ? err.message : "Failed to load dashboard data"
        )
      );
  }, []);

  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Admin Dashboard
      </h1>
      <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
        Welcome back.
      </p>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-400 sm:text-base">
          {error}
        </p>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6">
        <StatsCard label="Projects" value={projectCount ?? "..."} />
        <StatsCard label="Messages" value={messageCount ?? "..."} />
      </div>
    </>
  );
}