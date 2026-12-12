"use client";

import { useState } from "react";
import { type ProjectInput } from "@/lib/api/projects";

type ProjectFormProps = {
  initialValues?: ProjectInput;
  submitLabel?: string;
  onSubmit: (data: ProjectInput) => Promise<void>;
  onCancel: () => void;
};

export default function ProjectForm({
  initialValues,
  submitLabel = "Save",
  onSubmit,
  onCancel,
}: ProjectFormProps) {
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [description, setDescription] = useState(
    initialValues?.description ?? ""
  );
  const [imageUrl, setImageUrl] = useState(initialValues?.image_url ?? "");
  const [githubUrl, setGithubUrl] = useState(initialValues?.github_url ?? "");
  const [liveUrl, setLiveUrl] = useState(initialValues?.live_url ?? "");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsSubmitting(true);
    setError("");

    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim(),
        image_url: imageUrl.trim() || null,
        github_url: githubUrl.trim() || null,
        live_url: liveUrl.trim() || null,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-accent";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-border bg-surface p-6"
    >
      <div>
        <label
          htmlFor="title"
          className="mb-2 block text-sm font-medium text-foreground"
        >
          Title
        </label>
        <input
          id="title"
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={inputClass}
          placeholder="My Portfolio"
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor="description"
          className="mb-2 block text-sm font-medium text-foreground"
        >
          Description
        </label>
        <textarea
          id="description"
          required
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={inputClass}
          placeholder="What does this project do?"
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor="githubUrl"
          className="mb-2 block text-sm font-medium text-foreground"
        >
          GitHub URL (optional)
        </label>
        <input
          id="githubUrl"
          type="url"
          value={githubUrl}
          onChange={(e) => setGithubUrl(e.target.value)}
          className={inputClass}
          placeholder="https://github.com/you/project"
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor="liveUrl"
          className="mb-2 block text-sm font-medium text-foreground"
        >
          Live URL (optional)
        </label>
        <input
          id="liveUrl"
          type="url"
          value={liveUrl}
          onChange={(e) => setLiveUrl(e.target.value)}
          className={inputClass}
          placeholder="https://myproject.vercel.app"
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor="imageUrl"
          className="mb-2 block text-sm font-medium text-foreground"
        >
          Image URL (optional)
        </label>
        <input
          id="imageUrl"
          type="url"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          className={inputClass}
          placeholder="https://example.com/screenshot.png"
        />
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-400">
          {error}
        </p>
      )}

      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-border px-4 py-2 text-sm text-foreground transition hover:border-accent hover:text-accent"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-accent px-5 py-2 text-sm font-medium text-background transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}