import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import Image from "next/image";

export default function Hero() {
  return (
   <section
  data-aos="fade-up"
  className="flex min-h-screen flex-col items-center justify-center bg-gray-950 px-6 text-center text-white"
>
      <Image
        src="/profile.jpg"
        alt="Nikhil Ranjan Basumatary"
        width={250}
        height={250}
        className="mb-8 h-64 w-64 rounded-full border-4 border-blue-500 object-cover shadow-2xl"
      />

      <p className="mb-2 text-lg font-medium text-blue-400">
  👋 Hi, I'm
</p>
      <h1 className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-5xl font-bold text-transparent md:text-7xl">
        Nikhil Ranjan Basumatary
      </h1>

      <h2 className="mt-4 text-2xl text-gray-400 md:text-4xl">
        Full Stack Web Developer
      </h2>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
        I build modern, responsive, and user-friendly web applications using
        Next.js, React, Tailwind CSS, and Node.js.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
       <a
  href="#projects"
  className="rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:scale-105 hover:bg-blue-700"
>
 🚀 View Projects
</a>

<a
  href="#contact"
  className="rounded-lg border border-white px-6 py-3 font-semibold transition hover:scale-105 hover:bg-white hover:text-black"
>
  Contact Me
</a>
<a
  href="/resume.pdf"
  download
  className="rounded-lg bg-green-600 px-6 py-3 font-semibold transition hover:scale-105 hover:bg-green-700"
>
  Download Resume
</a>
      </div>
     <div className="mt-8 flex gap-6 text-3xl">
  <a
    href="https://github.com/YOUR_GITHUB_USERNAME"
    target="_blank"
    rel="noopener noreferrer"
    className="transition hover:scale-125 hover:text-blue-400"
  >
    <FaGithub />
  </a>

  <a
    href="https://linkedin.com/in/YOUR_LINKEDIN_USERNAME"
    target="_blank"
    rel="noopener noreferrer"
    className="transition hover:scale-125 hover:text-blue-400"
  >
    <FaLinkedin />
  </a>

  <a
    href="mailto:youremail@example.com"
    className="transition hover:scale-125 hover:text-blue-400"
  >
    <FaEnvelope />
  </a>
</div> 
    </section>
  );
}