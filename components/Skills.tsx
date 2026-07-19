import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
} from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 size={45} className="text-orange-500" /> },
    { name: "CSS", icon: <FaCss3Alt size={45} className="text-blue-500" /> },
    { name: "JavaScript", icon: <FaJs size={45} className="text-yellow-400" /> },
    { name: "TypeScript", icon: <SiTypescript size={45} className="text-blue-400" /> },
    { name: "React", icon: <FaReact size={45} className="text-cyan-400" /> },
    { name: "Next.js", icon: <SiNextdotjs size={45} /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss size={45} className="text-sky-400" /> },
    { name: "Node.js", icon: <FaNodeJs size={45} className="text-green-500" /> },
    { name: "Express", icon: <SiExpress size={45} /> },
    { name: "MongoDB", icon: <SiMongodb size={45} className="text-green-600" /> },
    { name: "Git", icon: <FaGitAlt size={45} className="text-orange-600" /> },
    { name: "GitHub", icon: <FaGithub size={45} /> },
  ];

  return (
    <section
  id="skills"
  data-aos="zoom-in"
  className="min-h-screen bg-gray-950 px-6 py-20 text-white"
>
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-center text-4xl font-bold text-transparent md:text-5xl">
          My Skills
        </h2>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {skills.map((skill) => (
           <div
  key={skill.name}
  className="flex flex-col items-center rounded-xl border border-gray-700 bg-gray-900 p-8 transition duration-300 hover:-translate-y-2 hover:scale-105 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/30"
>
              {skill.icon}

              <h3 className="mt-4 text-lg font-semibold">
                {skill.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}