"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";

const contactLink =
  "/contact?service=Internships%20%26%20Final-Year%20Project%20Guidance";

export default function CTA() {
  return (
    <section className="relative overflow-hidden px-6 py-24 md:px-16">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] border border-cyan-500/20 bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 shadow-2xl"
      >
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />

        <div className="relative px-8 py-16 text-center md:px-16">
          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white">
            Let's Discuss Your Project
          </span>

          <h2 className="mt-8 text-4xl font-bold leading-tight text-white md:text-5xl">
            Have an Engineering
            <br />
            Project in Mind?
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-blue-100">
            Discuss your project idea, academic requirements, and technical
            goals with ITE Tech Solutions. Let's explore the scope,
            technologies, and possible implementation approach together.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-5">
            <Link
              href={contactLink}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-blue-700 transition hover:scale-105"
            >
              Discuss Your Project
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <a
              href="https://wa.me/919607522007"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact ITE Tech Solutions on WhatsApp"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>

            <a
              href="tel:+919607522007"
              aria-label="Call ITE Tech Solutions"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              <Phone size={18} />
              Call Now
            </a>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-white/90">
            <span>✓ IEEE & Non-IEEE Project Guidance</span>
            <span>✓ Technical Assistance</span>
            <span>✓ Documentation Guidance</span>
            <span>✓ Online Consultation</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}