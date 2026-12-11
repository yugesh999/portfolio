import ContactForm from "@/components/public/ContactForm";

function Contact() {
  return (
    <section
      id="contact"
      className="flex min-h-[calc(100vh-4rem)] scroll-mt-16 items-center justify-center px-8 py-12"
    >
      <div className="w-full max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Get In Touch
        </h2>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          Have a question, an opportunity, or just want to connect? Feel free to reach
          out. I'd be happy to hear from you.
        </p>

        <ContactForm />
      </div>
    </section>
  );
}

export default Contact;