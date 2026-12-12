"use client";

import { useEffect, useState } from "react";
import {
  getContactMessages,
  deleteContactMessage,
  type AdminContactMessage,
} from "@/lib/api/contact-messages";
import ConfirmDialog from "@/components/admin/ConfirmDialog";

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<AdminContactMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [messageToDelete, setMessageToDelete] = useState<number | null>(null);

  useEffect(() => {
    getContactMessages()
      .then((res) => setMessages(res.data))
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Failed to load messages")
      )
      .finally(() => setIsLoading(false));
  }, []);

  const handleConfirmDelete = async () => {
    if (messageToDelete === null) return;

    try {
      await deleteContactMessage(messageToDelete);
      setMessages((prev) => prev.filter((m) => m.id !== messageToDelete));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete message");
    } finally {
      setMessageToDelete(null);
    }
  };

  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Contact Messages
      </h1>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-400 sm:text-base">
          {error}
        </p>
      )}

      {isLoading ? (
        <p className="mt-8 text-sm text-muted sm:text-base">Loading...</p>
      ) : messages.length === 0 ? (
        <p className="mt-8 text-sm text-muted sm:text-base">No messages yet.</p>
      ) : (
        <ul className="mt-8 space-y-4 sm:space-y-6">
          {messages.map((m) => (
            <li
              key={m.id}
              className="rounded-xl border border-border bg-surface p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-lg font-semibold sm:text-xl">{m.name}</p>
                  <a
                    href={`mailto:${m.email}`}
                    className="text-sm text-accent transition-colors hover:text-foreground sm:text-base"
                  >
                    {m.email}
                  </a>
                </div>
                <time className="shrink-0 text-xs text-muted sm:text-sm">
                  {new Date(m.created_at).toLocaleString()}
                </time>
              </div>

              {m.subject && (
                <p className="mt-3 text-sm font-medium sm:text-base">
                  {m.subject}
                </p>
              )}
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-muted sm:text-base">
                {m.message}
              </p>

              <button
                onClick={() => setMessageToDelete(m.id)}
                className="mt-5 text-sm font-medium text-red-400 transition hover:opacity-80 sm:text-base"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        isOpen={messageToDelete !== null}
        title="Delete message?"
        message="This message will be permanently deleted."
        onConfirm={handleConfirmDelete}
        onCancel={() => setMessageToDelete(null)}
      />
    </>
  );
}

