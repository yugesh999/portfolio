"use client";

import { useEffect, useState } from "react";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  type Project,
  type ProjectInput,
} from "@/lib/api/projects";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import ProjectForm from "@/components/admin/ProjectForm";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [projectToDelete, setProjectToDelete] = useState<number | null>(null);

  const [isAdding, setIsAdding] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  useEffect(() => {
    getProjects()
      .then((res) => setProjects(res.data))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Failed to load projects")
      )
      .finally(() => setIsLoading(false));
  }, []);

  const handleCreate = async (data: ProjectInput) => {
    const res = await createProject(data);
    setProjects((prev) => [res.data, ...prev]);
    setIsAdding(false);
  };

  const handleUpdate = async (data: ProjectInput) => {
    if (editingProject === null) return;

    const res = await updateProject(editingProject.id, data);

    setProjects((prev) =>
      prev.map((p) => (p.id === editingProject.id ? res.data : p))
    );
    setEditingProject(null);
  };

  const handleConfirmDelete = async () => {
    if (projectToDelete === null) return;

    try {
      await deleteProject(projectToDelete);
      setProjects((prev) => prev.filter((p) => p.id !== projectToDelete));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete project");
    } finally {
      setProjectToDelete(null);
    }
  };

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Projects
        </h1>

        {!isAdding && (
          <button
            onClick={() => {
              setEditingProject(null);
              setIsAdding(true);
            }}
            className="rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-background transition-all hover:-translate-y-1 hover:opacity-80 sm:px-6 sm:py-3 sm:text-base"
          >
            Add project
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-400 sm:text-base">
          {error}
        </p>
      )}

      {isAdding && (
        <div className="mt-8">
          <ProjectForm
            submitLabel="Add project"
            onSubmit={handleCreate}
            onCancel={() => setIsAdding(false)}
          />
        </div>
      )}

      {isLoading ? (
        <p className="mt-8 text-sm text-muted sm:text-base">Loading...</p>
      ) : projects.length === 0 ? (
        <p className="mt-8 text-sm text-muted sm:text-base">No projects yet.</p>
      ) : (
        <ul className="mt-8 space-y-4 sm:space-y-6">
          {projects.map((p) =>
            editingProject?.id === p.id ? (
              <li key={p.id}>
                <ProjectForm
                  initialValues={p}
                  submitLabel="Save changes"
                  onSubmit={handleUpdate}
                  onCancel={() => setEditingProject(null)}
                />
              </li>
            ) : (
              <li
                key={p.id}
                className="rounded-xl border border-border bg-surface p-5 sm:p-6"
              >
                <h2 className="text-lg font-semibold sm:text-xl">{p.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {p.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
                  {p.github_url && (
                    <a
                      href={p.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-accent transition-colors hover:text-foreground"
                    >
                      GitHub →
                    </a>
                  )}
                  {p.live_url && (
                    <a
                      href={p.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-accent transition-colors hover:text-foreground"
                    >
                      Live Demo →
                    </a>
                  )}
                </div>

                <div className="mt-5 flex gap-5">
                  <button
                    onClick={() => {
                      setIsAdding(false);
                      setEditingProject(p);
                    }}
                    className="text-sm font-medium text-accent transition-colors hover:text-foreground sm:text-base"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setProjectToDelete(p.id)}
                    className="text-sm font-medium text-red-400 transition hover:opacity-80 sm:text-base"
                  >
                    Delete
                  </button>
                </div>
              </li>
            )
          )}
        </ul>
      )}

      <ConfirmDialog
        isOpen={projectToDelete !== null}
        title="Delete project?"
        message="This project will be permanently deleted."
        onConfirm={handleConfirmDelete}
        onCancel={() => setProjectToDelete(null)}
      />
    </>
  );
}