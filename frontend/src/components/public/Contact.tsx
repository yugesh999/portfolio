import ContactForm from "@/components/public/ContactForm";

function Contact() {
  return (
    <section id="contact" className="min-h-[60vh]">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-3xl font-bold">
          Get In Touch
        </h2>

        <p className="mt-6 max-w-xl text-muted leading-relaxed">
          Have a question, an opportunity, or just want to connect? Feel free to reach
          out. I'd be happy to hear from you.
        </p>

        <ContactForm />

      </div>
    </section>
  );
}

export default Contact;