"use client";

import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Award,
  Users,
  GraduationCap,
  UserCheck,
  Workflow,
  Rocket,
} from "lucide-react";
import Link from "next/link";
import PageWrapper from "../../components/PageWrapper";

const internships = [
  {
    title: "Web Development Internship",
    duration: "3–6 Months",
    desc: "Learn modern frontend and web development through practical assignments, responsive website development, and guided technical projects.",
  },
  {
    title: "Python & Django Internship",
    duration: "3–6 Months",
    desc: "Explore Python programming, backend development, Django frameworks, REST APIs, and database integration through practical implementation.",
  },
  {
    title: "MERN Stack Internship",
    duration: "4–6 Months",
    desc: "Develop full-stack web application skills using MongoDB, Express.js, React, and Node.js through structured development projects.",
  },
  {
    title: "Database Internship",
    duration: "1–3 Months",
    desc: "Build practical database skills using MySQL, PostgreSQL, and MongoDB, including SQL queries, data management, and database optimization.",
  },
  {
    title: "Data Analytics Internship",
    duration: "2–4 Months",
    desc: "Learn to work with datasets, data visualization, SQL, Excel, Power BI, and business intelligence concepts through practical exercises.",
  },
  {
    title: "AI & Machine Learning Internship",
    duration: "3–6 Months",
    desc: "Explore Python-based AI applications, machine learning concepts, model development, and practical technology use cases.",
  },
  {
    title: "Industrial Training",
    duration: "4–6 Months",
    desc: "Develop technical skills through structured training, software engineering practices, practical assignments, and guided project work.",
  },
];

const benefits = [
  {
    icon: BriefcaseBusiness,
    title: "Practical Projects",
    desc: "Apply technical concepts through hands-on assignments and guided software development projects.",
  },
  {
    icon: Award,
    title: "Completion Certificate",
    desc: "Receive an internship completion certificate after successfully meeting the program requirements.",
  },
  {
    icon: Users,
    title: "Technical Guidance",
    desc: "Get guidance throughout the learning process and improve your understanding of modern technologies.",
  },
  {
    icon: GraduationCap,
    title: "Career Preparation",
    desc: "Improve your technical profile through project experience, resume guidance, and interview preparation.",
  },
];

const eligibility = [
  "Diploma (CS / IT) Students",
  "BE / BTech Students",
  "BCA Students",
  "BSc (CS / IT) Students",
  "MCA Students",
  "Fresh Graduates",
  "Career Switchers",
];

const process = [
  {
    step: "01",
    title: "Apply",
    desc: "Submit your internship enquiry with your educational and contact details.",
  },
  {
    step: "02",
    title: "Profile Review",
    desc: "Our team reviews your interests, background, and preferred technology.",
  },
  {
    step: "03",
    title: "Program Discussion",
    desc: "Discuss the internship duration, learning objectives, and program requirements.",
  },
  {
    step: "04",
    title: "Learning & Training",
    desc: "Start learning relevant technologies through structured technical guidance.",
  },
  {
    step: "05",
    title: "Project Work",
    desc: "Apply your knowledge through practical assignments and guided projects.",
  },
  {
    step: "06",
    title: "Completion",
    desc: "Complete the program requirements and receive applicable completion documentation.",
  },
];

const internshipEnquiry =
  "/contact?service=Internships%20%26%20Final-Year%20Project%20Guidance";

export default function InternshipClient() {
  return (
    <PageWrapper>
      <section className="relative min-h-screen overflow-hidden px-6 py-24 text-gray-900 transition-colors duration-500 dark:text-white md:px-16">
        {/* Background Glow */}
        <div className="pointer-events-none absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[140px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-20 text-center"
          >
            <h1 className="bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-500 bg-clip-text text-5xl font-bold leading-tight text-transparent dark:from-white dark:to-blue-400 md:text-7xl">
              Launch Your Career
            </h1>

            <p className="mt-4 text-2xl font-semibold text-gray-800 dark:text-gray-200 md:text-4xl">
              Build Practical Software Development Skills
            </p>

            <p className="mx-auto mt-8 max-w-4xl text-lg leading-9 text-gray-600 dark:text-gray-300 md:text-xl">
              Bridge the gap between academic learning and practical technology
              skills through structured internship programs, hands-on
              assignments, and guided software development projects.
            </p>

            <Link
              href={internshipEnquiry}
              className="mt-9 inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Explore Internship Opportunities
            </Link>
          </motion.div>

          {/* Internship Programs */}
          <section aria-labelledby="internship-programs">
            <div className="mb-12 text-center">
              <h2
                id="internship-programs"
                className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl"
              >
                Explore Our Internship Programs
              </h2>

              <p className="mx-auto mt-4 max-w-3xl text-gray-600 dark:text-gray-300">
                Choose a technology-focused learning path based on your
                educational background and career interests.
              </p>

              <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                Durations are indicative and may vary depending on the program
                and learning requirements.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {internships.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.07,
                  }}
                  whileHover={{ y: -7 }}
                  className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-gray-50 p-8 backdrop-blur-xl transition-colors dark:border-white/10 dark:bg-white/5 md:p-10"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 opacity-0 transition duration-500 group-hover:opacity-100" />

                  <div className="relative">
                    <h3 className="mb-5 text-2xl font-bold leading-tight text-cyan-600 dark:text-cyan-400 md:text-3xl">
                      {item.title}
                    </h3>

                    <span className="mb-6 inline-block rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-700 dark:text-cyan-400">
                      {item.duration}
                    </span>

                    <p className="text-base leading-8 text-gray-600 dark:text-gray-300">
                      {item.desc}
                    </p>

                    <Link
                      href={internshipEnquiry}
                      className="mt-7 inline-flex items-center font-semibold text-blue-700 transition hover:text-cyan-600 dark:text-cyan-400"
                    >
                      Enquire Now <span className="ml-2">→</span>
                    </Link>
                  </div>

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500 group-hover:w-full" />
                </motion.div>
              ))}
            </div>
          </section>

          {/* Program Benefits */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-28"
          >
            <h2 className="text-center text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
              Internship Benefits
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-center text-lg text-gray-600 dark:text-gray-300">
              Develop practical technical knowledge and strengthen your
              professional profile through structured learning and project
              experience.
            </p>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {benefits.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    whileHover={{ y: -7 }}
                    className="rounded-3xl border border-gray-200 bg-gray-50 p-8 text-center transition-all duration-300 hover:border-cyan-400/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] dark:border-white/10 dark:bg-white/5"
                  >
                    <Icon
                      size={42}
                      className="mx-auto mb-6 text-cyan-500"
                    />

                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.section>

          {/* Eligibility */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-28"
          >
            <h2 className="text-center text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
              Who Can Apply?
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-center text-lg text-gray-600 dark:text-gray-300">
              Our programs are intended for students, graduates, and aspiring
              professionals interested in developing their technology skills.
            </p>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {eligibility.map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ y: -5 }}
                  className="rounded-3xl border border-gray-200 bg-gray-50 p-8 text-center transition-all duration-300 hover:border-cyan-400/30 dark:border-white/10 dark:bg-white/5"
                >
                  <UserCheck
                    size={40}
                    className="mx-auto mb-5 text-cyan-500"
                  />

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {item}
                  </h3>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Internship Process */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-28"
          >
            <div className="text-center">
              <Workflow size={48} className="mx-auto mb-5 text-cyan-500" />

              <h2 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
                How Our Internship Process Works
              </h2>

              <p className="mx-auto mt-5 max-w-3xl text-lg text-gray-600 dark:text-gray-300">
                A structured process designed to help applicants understand
                program expectations and progress through practical learning.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {process.map((item) => (
                <motion.div
                  key={item.step}
                  whileHover={{ y: -5 }}
                  className="rounded-3xl border border-gray-200 bg-gray-50 p-8 transition-all duration-300 hover:border-cyan-400/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] dark:border-white/10 dark:bg-white/5"
                >
                  <div className="text-5xl font-bold text-cyan-500">
                    {item.step}
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Final CTA */}
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-28"
          >
            <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-500 p-10 text-center shadow-xl md:p-16">
              <Rocket size={54} className="mx-auto mb-6 text-white" />

              <h2 className="text-3xl font-bold text-white md:text-5xl">
                Ready to Start Your Technology Journey?
              </h2>

              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
                Take the next step towards building practical technology
                skills. Connect with ITE Tech Solutions to discuss available
                internship programs and learning opportunities.
              </p>

              <div className="mt-10">
                <Link
                  href={internshipEnquiry}
                  className="inline-flex rounded-full bg-white px-8 py-4 font-semibold text-blue-700 shadow-md transition duration-300 hover:scale-105"
                >
                  Apply for Internship
                </Link>
              </div>
            </div>
          </motion.section>
        </div>
      </section>
    </PageWrapper>
  );
}