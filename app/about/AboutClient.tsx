"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import PageWrapper from "../../components/PageWrapper";
import {
  ArrowRight,
  Code2,
  ShieldCheck,
  TrendingUp,
  Lightbulb,
  Cloud,
  Headset,
  Layers3,
} from "lucide-react";

const values = [
  {
    title: "Innovation",
    desc: "We use modern technologies and practical approaches to develop digital solutions that address real business challenges.",
    icon: Lightbulb,
  },
  {
    title: "Reliability",
    desc: "We focus on quality, security, performance and maintainability throughout the development process.",
    icon: ShieldCheck,
  },
  {
    title: "Growth",
    desc: "We help businesses and institutions use technology to improve operations and pursue new opportunities.",
    icon: TrendingUp,
  },
];

const highlights = [
  {
    value: "End-to-End",
    label: "Technology Solutions",
  },
  {
    value: "Business-Focused",
    label: "Development Approach",
  },
  {
    value: "Long-Term",
    label: "Technology Partnership",
  },
];

const reasons = [
  {
    title: "Practical Project Development",
    desc: "Solutions and project guidance focused on real-world requirements and practical implementation.",
    icon: Code2,
  },
  {
    title: "Scalable Architecture",
    desc: "Building applications with maintainability, performance and future growth in mind.",
    icon: Layers3,
  },
  {
    title: "Modern Technologies",
    desc: "Using suitable technologies and development practices for each project.",
    icon: Cloud,
  },
  {
    title: "Technical Assistance",
    desc: "Technology guidance and support throughout the project lifecycle.",
    icon: Headset,
  },
];

export default function AboutClient() {
  return (
    <PageWrapper>
      <section className="relative min-h-screen overflow-hidden px-5 sm:px-8 md:px-16 py-20 md:py-24 text-gray-900 dark:text-white bg-white dark:bg-[#0b1120] transition-colors duration-500">

        {/* Background Glow */}
        <div className="absolute top-0 left-0 w-72 md:w-96 h-72 md:h-96 bg-blue-500/10 dark:bg-blue-500/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="absolute bottom-0 right-0 w-72 md:w-96 h-72 md:h-96 bg-cyan-500/10 dark:bg-cyan-500/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative max-w-7xl mx-auto">

          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <div className="inline-block px-5 py-2 rounded-full border border-blue-400/20 bg-blue-500/10 text-blue-700 dark:text-blue-300 text-sm font-semibold tracking-wide">
              ABOUT ITE TECH SOLUTIONS
            </div>

            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-gray-900 dark:text-white">
              Building Technology That Drives{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Business Growth
              </span>
            </h1>

            <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto text-base md:text-lg leading-8 mt-6">
              ITE Tech Solutions is a technology-driven company delivering
              software development, web and mobile applications, AI and
              automation solutions, cloud and IT infrastructure, and
              cybersecurity services. We work with businesses, startups,
              educational institutions and individuals to turn technology
              requirements into practical digital solutions.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-9">

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold hover:scale-105 transition duration-300 shadow-lg"
              >
                Explore Our Services
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-gray-300 dark:border-white/20 text-gray-800 dark:text-white font-semibold hover:border-cyan-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition duration-300"
              >
                Get in Touch
              </Link>

            </div>
          </motion.div>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-16 md:mt-20">

            {highlights.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl p-7 text-center shadow-lg"
              >
                <h2 className="text-2xl md:text-3xl font-bold text-blue-600 dark:text-blue-400">
                  {item.value}
                </h2>

                <p className="mt-3 text-gray-600 dark:text-gray-300">
                  {item.label}
                </p>
              </motion.div>
            ))}

          </div>

          {/* Core Values */}
          <section className="mt-24 md:mt-28">

            <div className="text-center mb-12">
              <p className="text-cyan-600 dark:text-cyan-400 font-semibold tracking-wider uppercase text-sm">
                What Defines Us
              </p>

              <h2 className="text-3xl md:text-4xl font-bold mt-3">
                Our Core Values
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">

              {values.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.15,
                    }}
                    whileHover={{ y: -8 }}
                    className="relative overflow-hidden bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-2xl p-8 shadow-lg"
                  >
                    <div className="absolute inset-0 opacity-0 hover:opacity-100 transition duration-500 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 pointer-events-none" />

                    <div className="relative">

                      <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 mb-6">
                        <Icon size={28} />
                      </div>

                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                        {item.title}
                      </h3>

                      <p className="text-gray-600 dark:text-gray-300 leading-8">
                        {item.desc}
                      </p>

                    </div>
                  </motion.div>
                );
              })}

            </div>
          </section>

          {/* Mission and Vision */}
          <section className="grid lg:grid-cols-2 gap-7 mt-24 md:mt-28">

            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 shadow-lg rounded-3xl p-8 md:p-10"
            >
              <p className="text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-wider text-sm">
                Our Purpose
              </p>

              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
                Our Mission
              </h2>

              <p className="text-gray-600 dark:text-gray-300 leading-8">
                To empower businesses, startups and educational institutions
                through practical, innovative and reliable technology
                solutions that improve productivity and support sustainable
                growth.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 shadow-lg rounded-3xl p-8 md:p-10"
            >
              <p className="text-cyan-600 dark:text-cyan-400 font-semibold uppercase tracking-wider text-sm">
                Our Direction
              </p>

              <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
                Our Vision
              </h2>

              <p className="text-gray-600 dark:text-gray-300 leading-8">
                To build a trusted technology company recognised for
                delivering quality digital solutions, encouraging
                innovation and helping organisations adapt to an
                evolving digital world.
              </p>
            </motion.div>

          </section>

          {/* Founder Section */}
          <section className="mt-24 md:mt-28">

            <div className="text-center mb-12">
              <p className="text-cyan-600 dark:text-cyan-400 font-semibold uppercase tracking-wider text-sm">
                Leadership
              </p>

              <h2 className="text-3xl md:text-4xl font-bold mt-3">
                Meet Our Founder
              </h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 shadow-lg rounded-3xl p-6 md:p-10"
            >

              <div className="grid lg:grid-cols-3 gap-10 items-center">

                {/* Founder Image */}
                <div className="flex justify-center">

                  <Image
                    src="/projects/founder.png"
                    alt="Pushkar Bhegade, Founder and Director of ITE Tech Solutions"
                    width={320}
                    height={320}
                    className="w-56 h-56 md:w-72 md:h-72 rounded-3xl object-cover border border-blue-500/30 shadow-[0_0_40px_rgba(59,130,246,0.20)]"
                    priority
                  />

                </div>

                {/* Founder Information */}
                <div className="lg:col-span-2">

                  <p className="text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-wider text-sm">
                    Founder & Director
                  </p>

                  <h3 className="text-3xl md:text-4xl font-bold mt-3 text-gray-900 dark:text-white">
                    Pushkar Bhegade
                  </h3>

                  <p className="text-cyan-600 dark:text-cyan-400 text-lg font-semibold mt-2">
                    ITE Tech Solutions
                  </p>

                  <p className="mt-6 text-gray-600 dark:text-gray-300 leading-8">
                    Pushkar Bhegade is the Founder and Director of ITE
                    Tech Solutions. He is focused on building a technology
                    company that delivers practical software and IT
                    solutions for businesses, startups and educational
                    institutions.
                  </p>

                  <p className="mt-4 text-gray-600 dark:text-gray-300 leading-8">
                    His vision is to bring together technology,
                    innovation and problem-solving to develop digital
                    solutions that address real requirements. Through
                    ITE Tech Solutions, he aims to establish long-term
                    relationships built on quality, transparency and
                    continuous improvement.
                  </p>

                  <div className="mt-7">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-blue-600 dark:text-cyan-400 font-semibold hover:gap-4 transition-all"
                    >
                      Connect with ITE Tech Solutions
                      <ArrowRight size={18} />
                    </Link>
                  </div>

                </div>

              </div>
            </motion.div>

          </section>

          {/* Founder Quote */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12"
          >
            <div className="relative bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 shadow-lg rounded-3xl p-8 md:p-12">

              <blockquote className="text-center max-w-4xl mx-auto">

                <p className="text-xl md:text-3xl font-light leading-relaxed text-gray-700 dark:text-gray-200 italic">
                  &ldquo;We don&apos;t just build software. We build
                  digital solutions that help businesses innovate,
                  grow and move forward with confidence.&rdquo;
                </p>

                <footer className="mt-8">

                  <h4 className="text-xl font-semibold text-blue-600 dark:text-blue-400">
                    Pushkar Bhegade
                  </h4>

                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Founder & Director
                  </p>

                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                    ITE Tech Solutions
                  </p>

                </footer>

              </blockquote>
            </div>
          </motion.div>

          {/* Why Choose ITE */}
          <section className="mt-24 md:mt-28">

            <div className="text-center mb-12">

              <p className="text-cyan-600 dark:text-cyan-400 font-semibold uppercase tracking-wider text-sm">
                Our Approach
              </p>

              <h2 className="text-3xl md:text-4xl font-bold mt-3">
                Why Choose ITE Tech Solutions?
              </h2>

              <p className="mt-5 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-8">
                We focus on understanding your requirements and
                selecting the right technology to develop solutions
                that support your goals.
              </p>

            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

              {reasons.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    whileHover={{ y: -7 }}
                    className="bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 shadow-lg rounded-2xl p-7 text-center"
                  >

                    <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 mb-5">
                      <Icon size={27} />
                    </div>

                    <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-gray-600 dark:text-gray-300 leading-7 text-sm">
                      {item.desc}
                    </p>

                  </motion.div>
                );
              })}

            </div>
          </section>

          {/* CTA */}
          <section className="text-center py-24">

            <p className="text-cyan-600 dark:text-cyan-400 font-semibold uppercase tracking-wider text-sm">
              Let&apos;s Work Together
            </p>

            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mt-4 leading-tight">
              Let&apos;s Build Something Great Together
            </h2>

            <p className="mt-6 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-8">
              Have an idea, business requirement or technology
              challenge? Let&apos;s discuss how ITE Tech Solutions
              can help.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-9">

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold hover:scale-105 transition duration-300 shadow-lg"
              >
                Contact Us
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center px-9 py-4 rounded-full border border-gray-300 dark:border-white/20 text-gray-800 dark:text-white font-semibold hover:border-cyan-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition duration-300"
              >
                Explore Services
              </Link>

            </div>

          </section>

        </div>
      </section>
    </PageWrapper>
  );
}