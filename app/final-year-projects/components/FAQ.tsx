"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Do you provide IEEE-based projects?",
    answer:
      "We provide guidance for research-based IEEE and non-IEEE engineering project ideas. Topic selection and implementation feasibility are discussed according to your academic requirements.",
  },
  {
    question: "Which engineering branches do you support?",
    answer:
      "We primarily focus on Computer Engineering, Information Technology, Electronics & Computer Engineering, and selected technology-oriented projects from other engineering disciplines. Support depends on the project domain and technical requirements.",
  },
  {
    question: "Will I receive the project source code?",
    answer:
      "Source code availability and delivery are discussed according to the agreed project scope. Technical guidance can also include code walkthroughs, implementation explanations, and debugging assistance.",
  },
  {
    question: "Do you provide project documentation?",
    answer:
      "Documentation support can include project synopsis, SRS, UML diagrams, stage-wise reports, and presentation materials, depending on your college guidelines and the agreed scope.",
  },
  {
    question: "Is online technical support available?",
    answer:
      "Online discussions and technical guidance can be arranged through suitable communication platforms such as Google Meet, Zoom, or WhatsApp. The support schedule and duration are agreed upon before starting.",
  },
  {
    question: "Can the project be customized?",
    answer:
      "Project features, interface, and functionality can be discussed and customized based on academic requirements, technical feasibility, available resources, and the agreed project scope.",
  },
  {
    question: "How do I get started?",
    answer:
      "Contact ITE Tech Solutions with your engineering branch, project topic or domain, and college requirements. We can then discuss feasibility, scope, expected deliverables, and the next steps.",
  },
  {
    question: "Do you provide project cost and timeline details?",
    answer:
      "Yes. Estimated cost and timeline are discussed after understanding the project complexity, technology requirements, expected deliverables, and implementation scope.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="relative bg-gray-100 px-6 py-24 transition-colors duration-500 dark:bg-[#0d1728] md:px-16">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-3xl text-center"
      >
        <span className="inline-block rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-600 dark:text-cyan-400">
          Frequently Asked Questions
        </span>

        <h2 className="mt-6 text-4xl font-bold md:text-5xl">
          Have Questions?
        </h2>

        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
          Find answers to common questions about final-year engineering
          project development and technical guidance at ITE Tech Solutions.
        </p>
      </motion.div>

      <div className="mx-auto mt-20 max-w-4xl space-y-5">
        {faqs.map((faq, index) => {
          const isOpen = active === index;
          const answerId = `faq-answer-${index}`;

          return (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-lg dark:border-white/10 dark:bg-white/5"
            >
              <button
                type="button"
                onClick={() => setActive(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={answerId}
                className="flex w-full items-center justify-between gap-5 p-6 text-left md:p-7"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white md:text-xl">
                  {faq.question}
                </h3>

                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="shrink-0"
                >
                  <ChevronDown
                    className="text-cyan-500"
                    aria-hidden="true"
                  />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={answerId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="px-6 pb-7 md:px-7">
                      <p className="leading-8 text-gray-600 dark:text-gray-300">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}