"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Globe,
  Cloud,
  Cpu,
  Bot,
  Wrench,
} from "lucide-react";

const domains = [
  {
    title: "Artificial Intelligence & Machine Learning",
    icon: Brain,
    description:
      "Explore intelligent applications, predictive models, image processing, and machine learning concepts.",
    tech: ["Python", "TensorFlow", "OpenCV", "Scikit-Learn"],
  },
  {
    title: "Web & Mobile Development",
    icon: Globe,
    description:
      "Develop modern web applications, responsive interfaces, backend systems, and mobile application concepts.",
    tech: ["React", "Next.js", "Node.js", "Android"],
  },
  {
    title: "Cloud Computing & DevOps",
    icon: Cloud,
    description:
      "Understand cloud platforms, application deployment, containerization, and infrastructure management.",
    tech: ["AWS", "Azure", "Docker", "DevOps"],
  },
  {
    title: "IoT & Embedded Systems",
    icon: Cpu,
    description:
      "Explore connected devices, sensor-based applications, embedded programming, and hardware-software integration.",
    tech: ["Arduino", "ESP32", "Raspberry Pi", "Sensors"],
  },
  {
    title: "Robotics & Automation",
    icon: Bot,
    description:
      "Learn about automation concepts, robotic systems, embedded programming, and intelligent control applications.",
    tech: ["Automation", "ROS", "Embedded Systems", "Python"],
  },
  {
    title: "Mechanical Design & Analysis",
    icon: Wrench,
    description:
      "Explore computer-aided design, engineering analysis, mechanical simulations, and automation concepts.",
    tech: ["CAD", "ANSYS", "SolidWorks", "Automation"],
  },
];

export default function Domains() {
  return (
    <section
      id="domains"
      className="relative bg-gray-100 px-6 py-24 dark:bg-[#0d1728] md:px-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-3xl text-center"
      >
        <span className="inline-block rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-600 dark:text-cyan-400">
          Technology Areas
        </span>

        <h2 className="mt-6 text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">
          Explore Project Domains
        </h2>

        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
          Discover project ideas and technology areas across software,
          computing, electronics, and engineering disciplines. Project
          feasibility and implementation support are evaluated according
          to individual requirements.
        </p>
      </motion.div>

      <div className="mx-auto mt-16 grid max-w-7xl gap-8 lg:grid-cols-2 xl:grid-cols-3">
        {domains.map((domain, index) => {
          const Icon = domain.icon;

          return (
            <motion.div
              key={domain.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.07,
              }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-lg transition-all duration-300 hover:border-cyan-500/40 dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
                <Icon size={30} />
              </div>

              <h3 className="mt-7 text-2xl font-bold leading-snug text-gray-900 dark:text-white">
                {domain.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
                {domain.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {domain.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm text-blue-700 dark:border-white/10 dark:bg-white/5 dark:text-cyan-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      <p className="mx-auto mt-12 max-w-3xl text-center text-sm leading-7 text-gray-500 dark:text-gray-400">
        Technology selection depends on project objectives, academic
        requirements, available resources, and technical feasibility.
      </p>
    </section>
  );
}