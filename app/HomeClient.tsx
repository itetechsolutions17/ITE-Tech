"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import PageWrapper from "../components/PageWrapper";
import { Typewriter } from "react-simple-typewriter";

const projects = [
  {
    category: "Education Technology",
    title: "EduRefer Platform",
    description:
      "An education technology platform connecting learners with digital learning resources, career guidance, and educational opportunities.",
    image: "/projects/edurefer.jpg",
    imageAlt: "EduRefer education technology platform",
    featured: true,
  },
  {
    category: "Food & Hospitality",
    title: "Restaurant Ordering System",
    description:
      "A digital restaurant ordering solution designed to simplify menu browsing and online food ordering.",
    image: "/projects/ordering.jpg",
    imageAlt: "Restaurant ordering system",
    featured: true,
  },
  {
    category: "Academic & Engineering",
    title: "Final-Year Engineering Projects",
    description:
      "Academic project development and technical guidance across software development, web technologies, and emerging technology domains.",
    image: null,
    imageAlt: "Final-year engineering project showcase",
    featured: false,
  },
];

export default function HomeClient() {
  return (
    <PageWrapper>
      <main className="relative overflow-hidden bg-white dark:bg-[#081120] text-gray-900 dark:text-gray-200 min-h-screen transition-colors duration-500">
        {/* BACKGROUND GLOW */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/5 blur-[180px] rounded-full" />

        <div className="absolute top-[25%] right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[160px] rounded-full" />

        <div className="absolute -bottom-48 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-cyan-500/5 blur-[220px] rounded-full" />

        {/* HERO */}
        <section className="relative text-center py-28 px-6">
          <motion.div
            animate={{
              y: [15, -15, 15],
              x: [10, -10, 10],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-20 left-[8%] w-40 h-40 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-600/20 blur-3xl"
          />

          <motion.div
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="inline-block mb-8 px-5 py-2 rounded-full border border-blue-400/20 bg-blue-500/10 text-blue-700 dark:text-blue-300 text-sm font-medium tracking-wide hover:bg-blue-500/20 transition duration-300">
              Technology Partner for Digital Transformation
            </div>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight bg-gradient-to-r from-blue-900 dark:from-white via-blue-600 dark:via-blue-200 to-cyan-500 bg-clip-text text-transparent">
              Building Digital
              <br />
              Solutions That
              <br />
              Drive Business Growth
            </h1>

            <p className="mt-6 text-cyan-600 dark:text-cyan-400 font-medium tracking-wide">
              Website Development • Mobile Apps • AI • Cloud • Cybersecurity
            </p>

            <p className="max-w-3xl mx-auto mt-10 text-gray-600 dark:text-gray-300 text-lg md:text-xl leading-9">
              Empowering startups, enterprises, and organizations with innovative
              software, AI-powered solutions, cloud technologies, and
              enterprise-grade digital transformation services.
            </p>

            <div className="mt-8 flex justify-center h-10">
              <div className="relative">
                <div className="absolute inset-0 blur-xl bg-cyan-500/20 rounded-full" />

                <h2 className="relative text-xl md:text-2xl font-bold bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                  <Typewriter
                    words={[
                      "Got an Idea?",
                      "Need a Digital Solution?",
                      "Looking for Custom Software?",
                      "Need a Professional Website?",
                      "Need a Mobile Application?",
                      "Planning Cloud Migration?",
                      "Need AI Integration?",
                      "Protect Your Business with Cybersecurity.",
                      "Let's Build Something Amazing Together.",
                    ]}
                    loop={0}
                    cursor
                    cursorStyle="▋"
                    typeSpeed={70}
                    deleteSpeed={40}
                    delaySpeed={1800}
                  />
                </h2>
              </div>
            </div>

            {/* BUTTONS */}
            <div className="mt-12 flex justify-center gap-6 flex-wrap">
              <Link
                href="/services"
                className="group relative overflow-hidden px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold hover:shadow-[0_0_30px_rgba(6,182,212,0.35)] transition duration-300"
              >
                <span className="relative z-10">Explore Services</span>
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition" />
              </Link>

              <Link
                href="/contact"
                className="px-8 py-4 rounded-full border border-cyan-400/30 bg-white/5 backdrop-blur-lg text-cyan-700 dark:text-cyan-300 font-semibold hover:bg-cyan-400/10 hover:shadow-[0_0_30px_rgba(6,182,212,0.35)] transition duration-300"
              >
                Request Free Consultation
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-gray-600 dark:text-gray-300">
              <span>✓ Free Consultation</span>
              <span>✓ Custom Software Development</span>
              <span>✓ Enterprise-Grade Security</span>
              <span>✓ Dedicated Technical Support</span>
            </div>
          </motion.div>

          {/* SCROLL DOWN INDICATOR */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cyan-500 dark:text-cyan-400 text-2xl"
          >
            ↓
          </motion.div>
        </section>

        {/* TECH MARQUEE */}
        <section className="relative overflow-hidden py-10 border-y border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-[#081120] transition-colors duration-500">
          <div className="flex gap-6 whitespace-nowrap animate-marquee">
            {[
              "Next.js",
              "React",
              "AI Solutions",
              "Cloud Systems",
              "ERP Development",
              "UI/UX Design",
              "Automation",
              "Python",
              "Mobile Apps",
              "Enterprise Software",
              "Machine Learning",
              "API Development",
              "Node.js",
              "Java",
              "Cybersecurity",
              "DevOps",
              "CRM",
            ].map((item, i) => (
              <div
                key={i}
                className="px-6 py-3 rounded-full border bg-white dark:bg-white/5 border-gray-300 dark:border-blue-400/20 text-blue-700 dark:text-blue-300 backdrop-blur-lg text-sm font-medium"
              >
                {item}
              </div>
            ))}

            {[
              "Next.js",
              "React",
              "AI Solutions",
              "Cloud Systems",
              "ERP Development",
              "UI/UX Design",
              "Automation",
              "Python",
              "Mobile Apps",
              "Enterprise Software",
              "Machine Learning",
              "API Development",
              "Node.js",
              "Java",
              "Cybersecurity",
              "DevOps",
              "CRM",
            ].map((item, i) => (
              <div
                key={`dup-${i}`}
                className="px-6 py-3 rounded-full border border-blue-400/20 bg-white dark:bg-white/5 backdrop-blur-lg text-blue-700 dark:text-blue-300 text-sm font-medium"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        {/* FREE STRATEGY SESSION */}
        <section className="px-6 md:px-16 py-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 backdrop-blur-xl"
          >
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-cyan-500/10 blur-3xl rounded-full" />
            <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-blue-600/10 blur-3xl rounded-full" />

            <div className="relative grid lg:grid-cols-2 gap-12 items-center p-10 md:p-16">
              <div>
                <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-700 dark:text-cyan-300 text-sm font-medium">
                  Free Strategy Session
                </span>

                <h2 className="mt-6 text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
                  Got an Idea?
                </h2>

                <p className="mt-4 text-cyan-600 dark:text-cyan-400 text-2xl font-semibold">
                  Let&apos;s Build It Together.
                </p>

                <p className="mt-6 text-gray-600 dark:text-gray-300 leading-8 text-lg">
                  Every successful digital product starts with a conversation.
                  Whether you need a website, mobile application, enterprise
                  software, AI integration, cloud solutions, or cybersecurity
                  services, our team is here to guide you.
                </p>

                <div className="mt-8 flex flex-wrap gap-4 text-sm">
                  <span className="px-4 py-2 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300">
                    ✓ Free Consultation
                  </span>
                  <span className="px-4 py-2 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300">
                    ✓ Expert Guidance
                  </span>
                  <span className="px-4 py-2 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300">
                    ✓ Business Solutions
                  </span>
                </div>

                <Link
                  href="/contact"
                  className="inline-block mt-10 px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold hover:shadow-[0_0_30px_rgba(6,182,212,0.35)] transition duration-300"
                >
                  Request Free Consultation
                </Link>
              </div>

              <div className="hidden lg:flex justify-center">
                <div className="relative w-80 h-80">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600/20 to-cyan-500/20 blur-3xl animate-pulse" />
                  <div className="absolute inset-10 rounded-full border border-cyan-400/20 bg-gray-100 dark:bg-white/5 backdrop-blur-xl flex items-center justify-center">
                    <div className="text-center">
                      <h3 className="text-3xl font-bold text-cyan-600 dark:text-cyan-300">
                        Let&apos;s Talk
                      </h3>
                      <p className="mt-3 text-gray-600 dark:text-gray-300">
                        Your next successful project starts here.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* VALUE PROPOSITIONS */}
        <section className="px-6 md:px-16 py-12">
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { value: "Custom", label: "Business-Focused Solutions" },
              { value: "Scalable", label: "Modern Technology" },
              { value: "Secure", label: "Security-Conscious Development" },
              { value: "Ongoing", label: "Technical Support" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 backdrop-blur-xl p-8 text-center"
              >
                <h3 className="text-3xl md:text-4xl font-bold text-cyan-600 dark:text-cyan-400 mb-3">
                  {item.value}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PROJECT SHOWCASE */}
        <section className="relative px-6 md:px-16 py-24">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 text-sm font-medium">
              Our Work
            </span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-6 text-4xl md:text-5xl font-bold text-gray-900 dark:text-white"
            >
              Projects & Solutions
            </motion.h2>

            <p className="mt-6 text-gray-600 dark:text-gray-300 text-lg leading-8">
              Explore selected work across education technology, food and
              hospitality, and academic engineering projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 shadow-sm hover:shadow-xl hover:shadow-cyan-900/10 transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden bg-gray-100 dark:bg-[#101d30]">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-cyan-50 to-indigo-100 dark:from-[#10243d] dark:via-[#102d40] dark:to-[#17213b]">
                      <div className="w-20 h-20 rounded-2xl border border-cyan-500/30 bg-white/70 dark:bg-white/10 flex items-center justify-center">
                        <span className="text-4xl font-bold text-cyan-600 dark:text-cyan-300">
                          {"</>"}
                        </span>
                      </div>
                      <span className="mt-4 text-sm font-semibold tracking-widest text-gray-600 dark:text-gray-300">
                        ENGINEERING PROJECTS
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                  <span className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-white/90 text-gray-900 text-xs font-semibold">
                    {project.category}
                  </span>
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-gray-600 dark:text-gray-300 leading-7 text-sm">
                    {project.description}
                  </p>

                  <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-2 mt-7 text-cyan-700 dark:text-cyan-300 font-semibold text-sm hover:gap-3 transition-all"
                    aria-label={`Explore ${project.title} in portfolio`}
                  >
                    Explore Project
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-cyan-500/40 text-cyan-700 dark:text-cyan-300 font-semibold hover:bg-cyan-500/10 transition duration-300"
            >
              View All Projects
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        {/* SERVICES */}
        <section className="px-6 md:px-16 py-28">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl text-center font-bold mb-20"
          >
            Our Core Services
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Custom Software Development",
                desc: "Tailored software solutions to meet your unique business needs.",
              },
              {
                title: "AI & Machine Learning Solutions",
                desc: "Intelligent systems that enhance decision-making and automation.",
              },
              {
                title: "Cloud Solutions & Migration",
                desc: "Seamless cloud integration and migration for scalable operations.",
              },
              {
                title: "Web Application Development",
                desc: "Modern scalable web applications using latest technologies.",
              },
              {
                title: "Mobile App Development",
                desc: "Android & iOS applications with premium UI experiences.",
              },
              {
                title: "Enterprise Systems",
                desc: "ERP, CRM & automation systems for operational growth.",
              },
              {
                title: "Cybersecurity Services",
                desc: "Protecting your digital assets with security-focused solutions.",
              },
              {
                title: "IT Consulting & Support",
                desc: "Strategic IT consulting and reliable technical support to accelerate business growth.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="group relative overflow-hidden rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 backdrop-blur-xl p-8"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-blue-500/10 to-cyan-500/10" />
                <div className="relative">
                  <h3 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 mb-5">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-8">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* WHY US */}
        <section className="relative px-6 md:px-16 py-28 bg-gray-100 dark:bg-[#0d1728]">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl text-center font-bold mb-20"
          >
            Why Partner With Us?
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Business-Focused",
                desc: "Solutions designed around practical business requirements.",
              },
              {
                title: "Tailored Development",
                desc: "Technology choices and implementation aligned with project needs.",
              },
              {
                title: "Structured Execution",
                desc: "A milestone-driven approach to planning and development.",
              },
              {
                title: "Transparent Communication",
                desc: "Clear discussions about requirements, progress, and deliverables.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 backdrop-blur-xl p-8 text-center"
              >
                <h4 className="text-2xl font-bold mb-5 text-gray-900 dark:text-white">
                  {item.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300 leading-8">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="relative text-center py-32 px-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-cyan-500/10 blur-3xl" />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Ready to Transform Your Business?
            </h2>

            <p className="max-w-3xl mx-auto text-gray-600 dark:text-gray-300 text-xl leading-10">
              Transform your ideas into innovative digital solutions with ITE
              Tech Solutions. Whether you&apos;re building a startup,
              modernizing an existing business, or launching your next
              enterprise software, our team is ready to help you every step of
              the way.
            </p>

            <Link
              href="/contact"
              className="inline-block mt-10 px-8 py-4 rounded-full border border-cyan-500/30 bg-gray-100 dark:bg-white/5 backdrop-blur-lg text-cyan-700 dark:text-cyan-300 hover:bg-cyan-100 dark:hover:bg-cyan-400/10 transition duration-300"
            >
              Request Free Consultation
            </Link>
          </motion.div>
        </section>
      </main>
    </PageWrapper>
  );
}