"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import PageWrapper from "../../components/PageWrapper";
import {
  Code2,
  Globe,
  BrainCircuit,
  Smartphone,
  Cloud,
  ShieldCheck,
  Network,
  Headset,
  TestTube2,
  BriefcaseBusiness,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "Website & Web Application Development",
    slug: "website-development",
    desc: "Responsive business websites, dynamic web applications and scalable digital platforms built around your business requirements.",
    icon: Globe,
  },
  {
    title: "Custom Software Development",
    slug: "custom-software-development",
    desc: "Tailored software solutions, business management systems and applications designed to simplify operations and improve efficiency.",
    icon: Code2,
  },
  {
    title: "Mobile Application Development",
    slug: "mobile-app-development",
    desc: "Modern Android and iOS application development with intuitive interfaces and functionality focused on user needs.",
    icon: Smartphone,
  },
  {
    title: "AI & Automation Solutions",
    slug: "ai-automation",
    desc: "AI-powered applications, intelligent workflows and business process automation to help organizations work more efficiently.",
    icon: BrainCircuit,
  },
  {
    title: "Cloud & IT Infrastructure",
    slug: "cloud-infrastructure",
    desc: "Cloud deployment, infrastructure setup and IT solutions to support reliable, scalable and accessible business operations.",
    icon: Cloud,
  },
  {
    title: "Cybersecurity Solutions",
    slug: "cybersecurity",
    desc: "Security-focused IT solutions, system protection and guidance to help businesses strengthen their digital environments.",
    icon: ShieldCheck,
  },
  {
    title: "Hardware & Networking",
    slug: "hardware-networking",
    desc: "Computer hardware support, networking setup, troubleshooting and infrastructure assistance for business environments.",
    icon: Network,
  },
  {
    title: "IT Support & AMC",
    slug: "it-support-amc",
    desc: "Technical assistance, system maintenance and ongoing IT support to help keep your business technology operational.",
    icon: Headset,
  },
  {
    title: "Software Testing & QA",
    slug: "software-testing-qa",
    desc: "Software testing and quality assurance services focused on identifying issues, improving reliability and validating functionality.",
    icon: TestTube2,
  },
  {
    title: "IT Consulting & Technology Solutions",
    slug: "it-consulting",
    desc: "Technology consulting and practical IT recommendations to help businesses select and implement suitable digital solutions.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Internships & Final-Year Project Guidance",
    slug: "internships-project-guidance",
    desc: "Practical learning opportunities, project development support and technical guidance for engineering students.",
    icon: GraduationCap,
  },
];

export default function ServicesClient() {
  return (
    <PageWrapper>
      <main className="relative min-h-screen overflow-hidden bg-white text-gray-900 transition-colors duration-500 dark:bg-[#0b1120] dark:text-white">

        {/* Background Effects */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-blue-500/10 blur-[150px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[150px]"
        />

        {/* Hero Section */}
        <section className="relative px-6 pb-16 pt-24 text-center md:pb-20 md:pt-32">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mx-auto max-w-5xl"
          >
            <div className="mb-7 inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm font-semibold text-blue-700 dark:text-cyan-300">
              Technology Solutions for Businesses & Institutions
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-7xl">
              Our{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Services
              </span>
              <br />
              <span className="text-gray-900 dark:text-white">
                Technology That Moves You Forward
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-gray-600 dark:text-gray-300 md:text-lg">
              At ITE Tech Solutions, we provide software development, IT
              infrastructure, cybersecurity, AI automation and technology
              consulting services to help businesses build, improve and manage
              their digital operations.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700"
              >
                Discuss Your Project
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full border border-gray-300 px-7 py-3.5 font-semibold text-gray-800 transition-all duration-300 hover:border-blue-500 hover:text-blue-600 dark:border-white/20 dark:text-gray-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
              >
                About ITE
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Services Section */}
        <section className="relative px-6 py-16 md:px-12 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 text-center">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
                What We Offer
              </p>

              <h2 className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
                Our Technology Services
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600 dark:text-gray-400">
                Explore our range of technology services designed to address
                different business and technical requirements.
              </p>
            </div>

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <motion.article
                    key={service.slug}
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: (index % 3) * 0.08,
                    }}
                    whileHover={{
                      y: -7,
                      transition: { duration: 0.25 },
                    }}
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition-all duration-300 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/10 dark:border-white/10 dark:bg-slate-900 md:p-8"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-500/[0.04] to-cyan-500/[0.07] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <div className="relative flex h-full flex-col">
                      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 transition-transform duration-300 group-hover:scale-110">
                        <Icon
                          size={28}
                          strokeWidth={1.8}
                          className="text-cyan-600 dark:text-cyan-400"
                        />
                      </div>

                      <h3 className="mb-4 text-xl font-bold leading-snug text-gray-900 dark:text-white">
                        {service.title}
                      </h3>

                      <p className="flex-grow text-sm leading-7 text-gray-600 dark:text-gray-300 md:text-base">
                        {service.desc}
                      </p>

                      <Link
                        href={`/services/${service.slug}`}
                        aria-label={`Learn more about ${service.title}`}
                        className="mt-7 inline-flex w-fit items-center gap-2 font-semibold text-blue-600 transition-all duration-300 hover:gap-3 dark:text-cyan-400"
                      >
                        Learn More
                        <ArrowRight size={17} />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative px-6 py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 px-7 py-16 text-center shadow-2xl shadow-blue-900/10 md:px-16 md:py-20"
          >
            <h2 className="text-3xl font-extrabold leading-tight text-white md:text-5xl">
              Have a Project in Mind?
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-blue-50 md:text-lg">
              Let&apos;s discuss your requirements and explore how ITE Tech
              Solutions can help you with the right technology and development
              approach.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-blue-700 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Contact Our Team
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </section>
      </main>
    </PageWrapper>
  );
}