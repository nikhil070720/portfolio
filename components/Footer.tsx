export default function Footer() {
  return (
    <footer className="bg-black py-8 text-center text-gray-400">
      <h2 className="text-xl font-bold text-white">
        Nikhil Ranjan Basumatary
      </h2>

      <p className="mt-2">
        © 2026 All Rights Reserved.
      </p>

      <div className="mt-4 flex justify-center gap-6">
        <a href="https://github.com/" className="hover:text-white">
          GitHub
        </a>

        <a href="https://linkedin.com/" className="hover:text-white">
          LinkedIn
        </a>

        <a href="mailto:your@email.com" className="hover:text-white">
          Email
        </a>
      </div>
    </footer>
  );
}