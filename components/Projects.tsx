import Image from "next/image";
export default function Projects() {
  const projects = [
   {
  title: "Portfolio Website",
  image: "/projects/portfolio.png",
  description:
    "A modern portfolio website built using Next.js and Tailwind CSS.",
  tech: "Next.js • React • Tailwind CSS",
 github: "https://github.com/nikhil070720/portfolio",
live: "https://portfolio-iccy0evwx-nikhil70721.vercel.app/",
},
    {
  title: "Weather App",
  image: "/projects/weather.png",
  description:
    "A responsive weather application using a public weather API.",
  tech: "JavaScript • API • CSS",
  github: "#",
  live: "#",
},
    {
  title: "Todo App",
  image: "/projects/todo.png",
  description:
    "A task management app with add, edit, and delete features.",
  tech: "React • Node.js • MongoDB",
  github: "#",
  live: "#",
},
  ];

  return (
    <section
  id="projects"
  data-aos="fade-left"
  className="min-h-screen bg-gray-900 px-6 py-20 text-white"
>
      <div className="mx-auto max-w-6xl">
       <h2 className="mb-12 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-center text-4xl font-bold text-transparent md:text-5xl">
          My Projects
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
            className="rounded-xl border border-gray-700 bg-gray-950 p-6 shadow-lg transition duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-blue-500/30" 
            >
             <Image
  src={project.image}
  alt={project.title}
  width={500}
  height={300}
  className="mb-5 h-48 w-full rounded-lg object-cover"
/>

              <h3 className="text-2xl font-bold">
                {project.title}
              </h3>

              <p className="mt-3 text-gray-400">
                {project.description}
              </p>

              <p className="mt-4 text-sm text-blue-400">
                {project.tech}
              </p>

              <div className="mt-6 flex gap-4">
                <a
  href={project.live}
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700"
>
  Live Demo
</a>
            

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white px-4 py-2 hover:bg-white hover:text-black"
                >
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}