import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact ITE Tech Solutions | IT & Software Development Services",

  description:
    "Get in touch with ITE Tech Solutions for website development, custom software, mobile applications, AI automation, cybersecurity, cloud solutions, IT support and engineering project development. Discuss your requirements with our team.",

  alternates: {
    canonical: "https://itetechsolutions.com/contact",
  },

  openGraph: {
    title: "Contact ITE Tech Solutions | Let's Build Together",
    description:
      "Connect with ITE Tech Solutions for professional IT services, software development, web applications, AI solutions and engineering project development.",
    url: "https://itetechsolutions.com/contact",
    siteName: "ITE Tech Solutions",
    type: "website",
    images: [
      {
        url: "https://itetechsolutions.com/projects/logo-light.png",
        width: 512,
        height: 512,
        alt: "ITE Tech Solutions Logo",
      },
    ],
  },

  twitter: {
    card: "summary",
    title: "Contact ITE Tech Solutions",
    description:
      "Discuss your IT, software development and engineering project requirements with ITE Tech Solutions.",
    images: ["https://itetechsolutions.com/projects/logo-light.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function ContactPage() {
  return <ContactClient />;
}