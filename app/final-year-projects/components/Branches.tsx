"use client";

import { motion } from "framer-motion";
import {
  Laptop,
  MonitorSmartphone,
  Cpu,
  Cog,
} from "lucide-react";

const branches = [
  {
    title: "Computer Engineering",
    icon: Laptop,
    description:
      "Project guidance across Artificial Intelligence, Machine Learning, Web Development, Software Engineering, Cloud Computing, and Data Science.",
    technologies: ["AI & ML", "Web Development", "Cloud Computing"],
  },
  {
    title: "Information Technology",
    icon: MonitorSmartphone,
    description:
      "Explore software applications, mobile technologies, cybersecurity concepts, database systems, and enterprise solutions.",
    technologies: ["Web & Mobile Apps", "Cybersecurity", "Databases"],
  },
  {
    title: "Electronics & Computer",
    icon: Cpu,
    description:
      "Technical project concepts involving embedded systems, IoT applications, robotics, and hardware-software integration.",
    technologies: ["Embedded Systems", "IoT", "Robotics"],
  },
  {
    title: "Mechanical Engineering",
    icon: Cog,
    description:
      "Explore engineering project concepts involving CAD design, automation, design analysis, and mechanical systems.",
    technologies: ["CAD Concepts", "Automation", "Design Analysis"],
  },
];

export default function Branches() {
  return (
    <section className="relative px-6 py-24 md:px-16">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-3xl text-center"
      >
        <span className="inline-block rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-600 dark:text-cyan-400">
          Engineering Branches
        </span>

        <h2 className="mt-6 text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">
          Project Domains Across Engineering
        </h2>

        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
          Explore technology-focused project areas across different
          engineering disciplines. Available guidance and implementation
          support depend on the project scope and technical requirements.
        </p>
      </motion.div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
        {branches.map((branch, index) => {
          const Icon = branch.icon;

          return (
            <motion.div
              key={branch.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-lg transition-all duration-300 hover:border-cyan-500/40 dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg">
                <Icon size={30} />
              </div>

              <h3 className="mt-7 text-2xl font-bold text-gray-900 dark:text-white">
                {branch.title}
              </h3>

              <p className="mt-5 leading-8 text-gray-600 dark:text-gray-300">
                {branch.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {branch.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-700 dark:text-cyan-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}