import type { Metadata } from "next";
import InternshipClient from "./InternshipClient";

export const metadata: Metadata = {
  title: "Software Development Internships in Pune | ITE Tech Solutions",
  description:
    "Explore software development internship opportunities at ITE Tech Solutions. Gain practical exposure to web development, Python, MERN Stack, databases, data analytics, and AI/ML through guided technical projects.",
  alternates: {
    canonical: "/internship",
  },
  openGraph: {
    title: "Software Development Internships | ITE Tech Solutions",
    description:
      "Build practical technical skills through guided software development projects and internship opportunities at ITE Tech Solutions.",
    url: "https://itetechsolutions.com/internship",
    siteName: "ITE Tech Solutions",
    type: "website",
  },
};

export default function InternshipPage() {
  return <InternshipClient />;
}