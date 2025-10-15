import ContactForm from "@/components/ContactForm";

export default function Contact() {
  return (
    <div className="min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Get In Touch
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            I'm always excited to hear about new projects and opportunities. Let's create something amazing together.
          </p>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
