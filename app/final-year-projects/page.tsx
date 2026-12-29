import type { Metadata } from "next";
import PageWrapper from "@/components/PageWrapper";

import Hero from "./components/hero";
import AboutProjects from "./components/AboutProjects";
import Branches from "./components/Branches";
import Domains from "./components/Domains";
import Deliverables from "./components/Deliverables";
import Process from "./components/Process";
import WhyChoose from "./components/WhyChoose";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";

export const metadata: Metadata = {
  title: "Final Year Engineering Projects in Pune | ITE Tech Solutions",
  description:
    "Explore final year engineering project development and technical guidance at ITE Tech Solutions. Discover project domains including AI/ML, web development, IoT, cloud computing, and software development.",
  alternates: {
    canonical: "/final-year-projects",
  },
  openGraph: {
    title: "Final Year Engineering Projects | ITE Tech Solutions",
    description:
      "Explore engineering project development and technical guidance across AI/ML, web development, IoT, cloud computing, and software technologies.",
    url: "https://itetechsolutions.com/final-year-projects",
    siteName: "ITE Tech Solutions",
    type: "website",
  },
};

export default function FinalYearProjectsPage() {
  return (
    <PageWrapper>
      <main className="overflow-x-hidden bg-white text-gray-900 transition-colors duration-500 dark:bg-[#081120] dark:text-white">
        <Hero />
        <AboutProjects />
        <Branches />
        <Domains />
        <Deliverables />
        <Process />
        <WhyChoose />
        <FAQ />
        <CTA />
      </main>
    </PageWrapper>
  );
}