"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
} from "lucide-react";

const projectSupport = [
  "Research Paper Guidance",
  "Project Documentation",
  "Source Code Explanation",
  "Technical Mentoring",
  "Project Customization",
  "PPT & Report Preparation",
  "Viva Preparation",
];

const highlights = [
  "Research Paper Guidance",
  "Project Documentation",
  "Technical Mentoring",
  "Project Customization",
];

const projectEnquiry =
  "/contact?service=Internships%20%26%20Final-Year%20Project%20Guidance";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-36 md:px-16">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-0 top-0 h-[450px] w-[450px] rounded-full bg-blue-500/10 blur-[180px]" />

      <div className="pointer-events-none absolute right-0 top-40 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[180px]" />

      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[220px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-700 dark:text-cyan-300">
            <GraduationCap size={18} />
            Final Year Engineering Project Guidance
          </div>

          <h1 className="mt-8 text-4xl font-bold leading-tight text-gray-900 dark:text-white md:text-6xl">
            Engineering Project
            <span className="block bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Development &
            </span>
            Academic Guidance
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-9 text-gray-600 dark:text-gray-300 md:text-xl">
            Get technical guidance for your final-year engineering projects,
            from research paper understanding and technology selection to
            software implementation, documentation, project explanation, and
            viva preparation.
          </p>

          {/* CTA */}
          <div className="mt-10 flex flex-wrap gap-5">
            <Link
              href="#domains"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 font-semibold text-white transition hover:scale-105"
            >
              Explore Domains

              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <Link
              href={projectEnquiry}
              className="rounded-full border border-cyan-500/30 bg-white/60 px-8 py-4 font-semibold text-gray-900 backdrop-blur-xl transition hover:bg-cyan-500/10 dark:bg-white/5 dark:text-white"
            >
              Discuss Your Project
            </Link>
          </div>

          {/* Highlights */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2
                  className="shrink-0 text-cyan-500"
                  size={20}
                />

                <span className="text-gray-700 dark:text-gray-300">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="hidden justify-center lg:flex"
        >
          <div className="relative w-[390px] max-w-full rounded-[32px] border border-gray-200 bg-white/70 p-10 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center justify-between">
              <BookOpen className="text-cyan-500" size={40} />

              <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1 text-sm text-green-600 dark:text-green-400">
                Academic Support
              </span>
            </div>

            <h2 className="mt-8 text-3xl font-bold text-gray-900 dark:text-white">
              Project Support
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
              Technical assistance and guidance throughout your project
              development journey.
            </p>

            <div className="mt-8 space-y-4">
              {projectSupport.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 dark:border-white/10 dark:bg-white/5"
                >
                  <CheckCircle2
                    size={18}
                    className="shrink-0 text-cyan-500"
                  />

                  <span className="text-sm text-gray-800 dark:text-gray-200">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs leading-5 text-gray-500 dark:text-gray-400">
              Specific deliverables and support are discussed and finalized
              according to the selected project requirements.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}