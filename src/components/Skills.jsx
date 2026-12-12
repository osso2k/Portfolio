import { motion } from "motion/react";

const skillGroups = [
  { title: "Languages", skills: ["TypeScript", "JavaScript", "Python", "C/C++", "SQL", "HTML/CSS"] },
  { title: "Frontend", skills: ["React", "Next.js", "Tailwind CSS", "Three.js"] },
  { title: "Backend", skills: ["Node.js", "Express", "FastAPI", "REST APIs"] },
  { title: "Data & tools", skills: ["PostgreSQL", "MongoDB", "SQLite", "Docker", "Git"] },
];

const Skills = () => (
  <section id="skills" className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
    <div className="border-b border-zinc-800 pb-3 mb-5">
      {/* <h2 className="text-2xl md:text-3xl font-semibold">Skills</h2>
      <p className="text-sm md:text-base text-zinc-400 mt-1">Tools and technologies I’ve used across my projects.</p> */}
    </div>
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
      {skillGroups.map(({ title, skills }, index) => (
        <motion.div
          key={title}
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ ease: "easeOut", duration: 0.45 }}
          className={`rounded-lg border border-zinc-800 bg-[hsl(0,0%,6%)] p-4 ${
            index === 0 || index === skillGroups.length - 1
              ? "md:col-span-2 md:w-1/2 md:justify-self-center"
              : ""
          }`}
        >
          <h3 className="text-base font-medium text-white mb-3">{title}</h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill} className="rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-sm text-zinc-200">
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Skills;

