"use client";

import { motion } from "framer-motion";
import PageWrapper from "../../components/PageWrapper";
import Image from "next/image";
import Link from "next/link";

import {
  GraduationCap,
  Utensils,
  Code2,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

const projects = [
  {
    title: "EduRefer Platform",
    desc: "An education technology platform connecting learners with digital learning resources, career guidance, and educational opportunities.",
    image: "/projects/edurefer.jpg",
    tech: ["Next.js", "Node.js", "MongoDB"],
    icon: GraduationCap,
    category: "Education Technology",
    status: "Live",
    url: "https://edurefertech.com",
    action: "View Live Platform",
    external: true,
  },
  {
    title: "Restaurant Ordering System",
    desc: "A digital restaurant ordering solution designed to simplify menu browsing and online food ordering.",
    image: "/projects/ordering.jpg",
    tech: [],
    icon: Utensils,
    category: "Food & Hospitality",
    status: "Live",
    url: "https://flutes-resto.vercel.app",
    action: "View Live Project",
    external: true,
  },
  {
    title: "Final-Year Engineering Projects",
    desc: "Academic project development and technical guidance across software development, web technologies, and emerging technology domains.",
    image: "",
    tech: [
      "Software Development",
      "Web Technologies",
      "AI & Machine Learning",
    ],
    icon: Code2,
    category: "Academic & Engineering",
    status: "Project Work",
    url: "/contact?service=Internships%20%26%20Final-Year%20Project%20Guidance",
    action: "Discuss a Project",
    external: false,
  },
];

export default function PortfolioClient() {
  return (
    <PageWrapper>
      <main className="min-h-screen bg-white px-6 py-24 text-gray-900 transition-colors duration-500 dark:bg-[#0b1120] dark:text-white md:px-16">

        {/* HERO */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <h1 className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-400 bg-clip-text text-5xl font-bold text-transparent md:text-7xl">
            Our Portfolio
          </h1>

          <p className="mx-auto mt-8 max-w-4xl text-xl leading-9 text-gray-600 dark:text-gray-300">
            Explore selected digital solutions and engineering project work
            developed for educational, hospitality, and technology-focused
            requirements.
          </p>
        </motion.div>

        {/* PROJECTS */}
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="h-full overflow-hidden rounded-3xl border border-gray-200 bg-gray-50 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/30 hover:shadow-[0_0_35px_rgba(6,182,212,0.18)] dark:border-white/10 dark:bg-white/5">

                  {/* PROJECT IMAGE / PLACEHOLDER */}
                  <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-[#14243c] dark:to-[#0b1120]">

                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={`${project.title} project preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="text-center">
                        <Icon
                          size={64}
                          strokeWidth={1.3}
                          className="mx-auto text-cyan-600 dark:text-cyan-400"
                        />
                        <p className="mt-4 text-sm font-medium text-gray-600 dark:text-gray-300">
                          Engineering & Development
                        </p>
                      </div>
                    )}

                    {project.status === "Live" && (
                      <span className="absolute right-4 top-4 rounded-full bg-green-500 px-4 py-1.5 text-xs font-bold text-white shadow-lg">
                        LIVE PROJECT
                      </span>
                    )}

                  </div>

                  {/* PROJECT CONTENT */}
                  <div className="p-7">

                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                      <span
                        className={`rounded-full px-3 py-1 text-sm font-medium ${project.status === "Live"
                            ? "bg-green-500/10 text-green-600 dark:text-green-400"
                            : "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                          }`}
                      >
                        {project.status}
                      </span>

                      <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-600 dark:text-cyan-400">
                        {project.category}
                      </span>

                    </div>

                    <div className="mb-4 flex items-center gap-3">

                      <Icon
                        size={26}
                        className="shrink-0 text-cyan-500"
                      />

                      <h2 className="text-xl font-bold text-gray-900 dark:text-white md:text-2xl">
                        {project.title}
                      </h2>

                    </div>

                    <p className="leading-7 text-gray-600 dark:text-gray-300">
                      {project.desc}
                    </p>

                    {/* TECHNOLOGIES */}
                    {project.tech.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-2">

                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-600 dark:text-blue-300"
                          >
                            {tech}
                          </span>
                        ))}

                      </div>
                    )}

                    {/* ACTION */}
                    <Link
                      href={project.url}
                      target={project.external ? "_blank" : undefined}
                      rel={
                        project.external
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 font-semibold text-white transition hover:scale-[1.02]"
                    >
                      {project.action}

                      {project.external ? (
                        <ExternalLink size={18} />
                      ) : (
                        <ArrowRight size={18} />
                      )}
                    </Link>

                  </div>
                </div>
              </motion.div>
            );
          })}

        </div>

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-28"
        >
          <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-14 text-center md:px-16">

            <h2 className="text-4xl font-bold text-white md:text-5xl">
              Have a Project Idea?
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
              Whether you are a business, startup, educational institute, or
              engineering student, ITE Tech Solutions can help you explore
              practical technology solutions for your requirements.
            </p>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-blue-700 transition hover:scale-105"
            >
              Discuss Your Project
              <ArrowRight size={18} />
            </Link>

          </div>
        </motion.section>

      </main>
    </PageWrapper>
  );
}