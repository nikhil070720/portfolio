export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-gray-950 px-6 py-20 text-white"
    >
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-6 text-4xl font-bold">
          Contact Me
        </h2>

        <p className="mb-10 text-gray-400">
          I'm always open to new opportunities and collaborations.
        </p>

        <div className="space-y-4 text-lg">
          <p>📧 Email: your@email.com</p>

          <p>📱 Phone: +91 XXXXXXXXXX</p>

          <p>📍 Assam, India</p>
        </div>

        <div className="mt-10 flex justify-center gap-6">
          <a
            href="https://github.com/"
            target="_blank"
            className="rounded-lg bg-gray-800 px-6 py-3 hover:bg-blue-600"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            className="rounded-lg bg-gray-800 px-6 py-3 hover:bg-blue-600"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}