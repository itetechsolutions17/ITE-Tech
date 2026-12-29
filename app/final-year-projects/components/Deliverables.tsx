"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  FileText,
  BookOpen,
  Code2,
  Presentation,
  GraduationCap,
  Headphones,
  ShieldCheck,
} from "lucide-react";

const deliverables = [
  "Research Paper Selection & Guidance",
  "Reference Paper Recommendations",
  "Project Synopsis & Documentation",
  "Stage I & Stage II Reports",
  "SRS & UML Diagrams, Where Required",
  "Source Code Based on Project Scope",
  "Code Walkthrough & Explanation",
  "Algorithms & Flowcharts",
  "Project Presentation (PPT) Guidance",
  "GUI Design & Customization",
  "Technical Support & Debugging Guidance",
  "Project Demonstration Preparation",
];

const features = [
  {
    icon: FileText,
    title: "Project Documentation",
    desc: "Guidance with project reports, synopsis, diagrams, and other academic documentation.",
  },
  {
    icon: Code2,
    title: "Technical Implementation",
    desc: "Development assistance, debugging, and implementation guidance based on project requirements.",
  },
  {
    icon: Presentation,
    title: "Presentation Preparation",
    desc: "Support with project presentations, demonstrations, and explaining technical concepts.",
  },
  {
    icon: GraduationCap,
    title: "Academic Guidance",
    desc: "Technical mentoring to help students understand their project and its implementation.",
  },
  {
    icon: Headphones,
    title: "Technical Support",
    desc: "Assistance with project-related technical questions and troubleshooting during the agreed support period.",
  },
  {
    icon: ShieldCheck,
    title: "Quality-Focused Approach",
    desc: "Structured project execution with suitable technologies and attention to implementation quality.",
  },
];

export default function Deliverables() {
  return (
    <section className="relative px-6 py-24 md:px-16">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-3xl text-center"
      >
        <span className="inline-block rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-cyan-600 dark:text-cyan-400">
          Project Support & Deliverables
        </span>

        <h2 className="mt-6 text-4xl font-bold md:text-5xl">
          What You Can Expect
        </h2>

        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
          Get structured technical guidance and project support throughout
          your final-year engineering journey. Deliverables are finalized
          according to your project scope, academic requirements, and agreed
          services.
        </p>
      </motion.div>

      <div className="mx-auto mt-20 grid max-w-7xl gap-12 lg:grid-cols-2">
        {/* Deliverables */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg dark:border-white/10 dark:bg-white/5 md:p-10"
        >
          <div className="mb-8 flex items-center gap-3">
            <BookOpen className="text-cyan-500" size={30} />

            <h3 className="text-2xl font-bold md:text-3xl">
              Project Deliverables
            </h3>
          </div>

          <div className="grid gap-5">
            {deliverables.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 shrink-0 text-cyan-500"
                  size={22}
                />

                <span className="text-gray-700 dark:text-gray-300">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-8 border-t border-gray-200 pt-5 text-sm leading-6 text-gray-500 dark:border-white/10 dark:text-gray-400">
            The exact deliverables, timelines, and level of implementation
            support will be discussed and confirmed before the project begins.
          </p>
        </motion.div>

        {/* Support Features */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid gap-6 sm:grid-cols-2"
        >
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
                className="rounded-3xl border border-gray-200 bg-white p-7 shadow-lg dark:border-white/10 dark:bg-white/5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
                  <Icon size={28} />
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}