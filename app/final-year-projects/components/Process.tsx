"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  Lightbulb,
  Code2,
  FileText,
  Presentation,
  LifeBuoy,
} from "lucide-react";

const steps = [
  {
    title: "Requirement Discussion",
    desc: "Discuss your academic guidelines, project objectives, expected outcomes, and technical requirements.",
    icon: MessageSquare,
  },
  {
    title: "Topic & Technology Selection",
    desc: "Identify a suitable project topic and select technologies based on your branch, interests, and project scope.",
    icon: Lightbulb,
  },
  {
    title: "Planning & Implementation",
    desc: "Plan the project structure and work through development, implementation, and technical problem-solving.",
    icon: Code2,
  },
  {
    title: "Documentation",
    desc: "Get guidance with the synopsis, project reports, diagrams, and other required academic documentation.",
    icon: FileText,
  },
  {
    title: "Demo & Viva Preparation",
    desc: "Understand the project workflow, prepare for demonstrations, and improve your ability to explain the implementation.",
    icon: Presentation,
  },
  {
    title: "Review & Technical Guidance",
    desc: "Discuss project progress, resolve technical queries, and receive guidance within the agreed support scope.",
    icon: LifeBuoy,
  },
];

export default function Process() {
  return (
    <section className="bg-gray-100 px-6 py-24 transition-colors duration-500 dark:bg-[#0d1728] md:px-16">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-3xl text-center"
      >
        <span className="inline-block rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-600 dark:text-cyan-400">
          Our Workflow
        </span>

        <h2 className="mt-6 text-4xl font-bold md:text-5xl">
          How We Work
        </h2>

        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
          A structured approach to understanding your requirements, planning
          the project, providing technical guidance, and preparing for academic
          evaluation.
        </p>
      </motion.div>

      <div className="mx-auto mt-20 grid max-w-7xl gap-8 md:grid-cols-2 xl:grid-cols-3">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              whileHover={{ y: -5 }}
              className="relative rounded-3xl border border-gray-200 bg-white p-8 shadow-lg dark:border-white/10 dark:bg-white/5"
            >
              <div
                aria-hidden="true"
                className="absolute right-6 top-6 text-5xl font-bold text-cyan-500/10"
              >
                0{index + 1}
              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
                <Icon size={30} />
              </div>

              <h3 className="mt-8 text-2xl font-bold">
                {step.title}
              </h3>

              <p className="mt-5 leading-8 text-gray-600 dark:text-gray-300">
                {step.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}