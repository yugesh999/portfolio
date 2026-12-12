"use client";

import { useEffect, useState } from "react";
import { sendContactMessage } from "@/lib/api/contact-messages";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitStatus, setSubmitStatus] = useState<
    "success" | "error" | ""
  >("");

  useEffect(() => {
    if (submitStatus !== "success") return;

    const timer = setTimeout(() => {
      setSubmitMessage("");
      setSubmitStatus("");
    }, 4000);

    return () => clearTimeout(timer);
  }, [submitStatus]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitMessage("");
    setSubmitStatus("");

    // Name validation
    const nameRegex =
      /^[\p{L}\p{M}]+(?:[ '\u2019.-][\p{L}\p{M}]+)*$/u;
    const trimmedName = formData.name.trim();

    if (trimmedName.length < 2 || !nameRegex.test(trimmedName)) {
      setSubmitStatus("error");
      setSubmitMessage("Please enter a valid name.");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const trimmedEmail = formData.email.trim();

    if (!emailRegex.test(trimmedEmail)) {
      setSubmitStatus("error");
      setSubmitMessage("Please enter a valid email address.");
      return;
    }

    // Subject validation
    const trimmedSubject = formData.subject.trim();
    const subjectRegex =
      /^[\p{L}\p{M}\p{N}\s.,!?;:'"()\-]*$/u;

    if (
      trimmedSubject.length > 100 ||
      !subjectRegex.test(trimmedSubject)
    ) {
      setSubmitStatus("error");
      setSubmitMessage(
        "Please enter a valid subject (maximum 100 characters)."
      );
      return;
    }

    // Message validation
    const trimmedMessage = formData.message.trim();

    if (!trimmedMessage) {
      setSubmitStatus("error");
      setSubmitMessage("Please enter a message.");
      return;
    }

    setIsSubmitting(true);

    try {
      await sendContactMessage({
        ...formData,
        name: trimmedName,
        email: trimmedEmail,
        subject: trimmedSubject,
        message: trimmedMessage,
      });

      setSubmitStatus("success");
      setSubmitMessage("Message sent successfully!");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setSubmitStatus("error");

      if (error instanceof Error) {
        setSubmitMessage(error.message);
      } else {
        setSubmitMessage("Something went wrong. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFieldChange = (
    field: keyof typeof formData,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (submitStatus === "error") {
      setSubmitMessage("");
      setSubmitStatus("");
    }
  };

  return (
    <form className="mt-8 w-full max-w-xl" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium">
          Name
        </label>

        <input
          type="text"
          id="name"
          name="name"
          maxLength={100}
          placeholder="Your name"
          required
          value={formData.name}
          onChange={(e) => handleFieldChange("name", e.target.value)}
          className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-base text-foreground outline-none focus:border-accent"
        />
      </div>

      <div className="mt-6">
        <label htmlFor="email" className="mb-2 block text-sm font-medium">
          Email
        </label>

        <input
          type="email"
          id="email"
          name="email"
          maxLength={254}
          placeholder="Your email address"
          required
          value={formData.email}
          onChange={(e) => handleFieldChange("email", e.target.value)}
          className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-base text-foreground outline-none focus:border-accent"
        />
      </div>

      <div className="mt-6">
        <label htmlFor="subject" className="mb-2 block text-sm font-medium">
          Subject <span className="text-muted">(Optional)</span>
        </label>

        <input
          type="text"
          id="subject"
          name="subject"
          maxLength={100}
          placeholder="What's this about?"
          value={formData.subject}
          onChange={(e) => handleFieldChange("subject", e.target.value)}
          className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-base text-foreground outline-none focus:border-accent"
        />
      </div>

      <div className="mt-6">
        <label htmlFor="message" className="mb-2 block text-sm font-medium">
          Message
        </label>

        <textarea
          id="message"
          name="message"
          maxLength={2000}
          rows={5}
          placeholder="Write your message..."
          required
          value={formData.message}
          onChange={(e) => handleFieldChange("message", e.target.value)}
          className="w-full resize-y rounded-lg border border-border bg-surface px-4 py-3 text-base text-foreground outline-none focus:border-accent"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 w-full rounded-xl bg-accent px-6 py-3 font-medium text-background transition-all hover:-translate-y-1 hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50 sm:w-fit"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>

      {submitMessage && (
        <p
          className={`mt-4 text-sm ${submitStatus === "success"
              ? "text-green-400"
              : "text-red-400"
            }`}
          role="status"
        >
          {submitMessage}
        </p>
      )}
    </form>
  );
}

export default ContactForm;
