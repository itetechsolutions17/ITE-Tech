"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  FileText,
  Code2,
  Users,
} from "lucide-react";

const supportAreas = [
  {
    icon: GraduationCap,
    title: "IEEE & Non-IEEE Projects",
    desc: "Explore project concepts and research-based ideas across various engineering and technology domains.",
  },
  {
    icon: FileText,
    title: "Project Documentation",
    desc: "Guidance with project synopsis, reports, presentations, SRS, and UML diagrams as per project requirements.",
  },
  {
    icon: Code2,
    title: "Project Implementation",
    desc: "Technical assistance with software development, implementation, debugging, and understanding project functionality.",
  },
  {
    icon: Users,
    title: "Technical Mentoring",
    desc: "Get guidance to understand technologies, development approaches, project architecture, and implementation.",
  },
];

export default function AboutProjects() {
  return (
    <section className="relative px-6 py-24 md:px-16">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-cyan-600 dark:text-cyan-400">
            About Our Services
          </span>

          <h2 className="mt-6 text-4xl font-bold leading-tight text-gray-900 dark:text-white md:text-5xl">
            Final Year Engineering
            <br />
            Project Development & Guidance
          </h2>

          <p className="mt-8 text-lg leading-9 text-gray-600 dark:text-gray-300">
            At{" "}
            <span className="font-semibold text-cyan-600 dark:text-cyan-400">
              ITE Tech Solutions
            </span>
            , we offer technical guidance and project development support for
            engineering students across various technology domains.
          </p>

          <p className="mt-6 text-lg leading-9 text-gray-600 dark:text-gray-300">
            Our focus is to help students understand modern technologies,
            explore practical solutions, work through implementation challenges,
            and develop the technical knowledge required to explain and present
            their academic projects confidently.
          </p>
        </motion.div>

        {/* Right Cards */}
        <div className="grid gap-6 sm:grid-cols-2">
          {supportAreas.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -6 }}
                className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg transition-colors dark:border-white/10 dark:bg-white/5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
                  <Icon size={28} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-gray-900 dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-600 dark:text-gray-300">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}