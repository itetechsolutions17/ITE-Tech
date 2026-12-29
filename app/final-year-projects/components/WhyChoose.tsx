"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Brain,
  Clock3,
  BadgeCheck,
  Users,
  Headset,
} from "lucide-react";

const features = [
  {
    title: "Modern Technology Domains",
    description:
      "Explore project opportunities across AI, Machine Learning, Web Development, Cloud Computing, IoT, and other technology domains.",
    icon: Brain,
  },
  {
    title: "Documentation Guidance",
    description:
      "Get assistance with project reports, synopsis, SRS, UML diagrams, and presentation preparation based on academic requirements.",
    icon: BadgeCheck,
  },
  {
    title: "Practical Technical Guidance",
    description:
      "Understand project architecture, development concepts, implementation approaches, and technical workflows.",
    icon: Users,
  },
  {
    title: "Structured Project Planning",
    description:
      "Work through defined project stages with requirement discussions, planning, implementation, and progress reviews.",
    icon: Clock3,
  },
  {
    title: "Technical Assistance",
    description:
      "Discuss project-related questions and troubleshooting through mutually agreed online communication channels.",
    icon: Headset,
  },
  {
    title: "Learning-Focused Approach",
    description:
      "Build a better understanding of project concepts, technologies, implementation, and academic presentation.",
    icon: ShieldCheck,
  },
];

export default function WhyChoose() {
  return (
    <section className="relative px-6 py-24 md:px-16">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-3xl text-center"
      >
        <span className="inline-block rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-600 dark:text-cyan-400">
          Why Choose ITE
        </span>

        <h2 className="mt-6 text-4xl font-bold md:text-5xl">
          Why Consider
          <br />
          ITE Tech Solutions?
        </h2>

        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
          We focus on practical technical guidance, structured project
          planning, and helping engineering students understand the
          technologies and concepts behind their projects.
        </p>
      </motion.div>

      <div className="mx-auto mt-20 grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              whileHover={{ y: -5 }}
              className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-lg transition-all duration-300 hover:border-cyan-500/40 dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
                <Icon size={30} />
              </div>

              <h3 className="mt-8 text-2xl font-bold">
                {feature.title}
              </h3>

              <p className="mt-5 leading-8 text-gray-600 dark:text-gray-300">
                {feature.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}