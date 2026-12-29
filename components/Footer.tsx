import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    label: "Website & Web Development",
    href: "/services/website-development",
  },
  {
    label: "Custom Software Development",
    href: "/services/custom-software-development",
  },
  {
    label: "Mobile App Development",
    href: "/services/mobile-app-development",
  },
  {
    label: "AI & Automation Solutions",
    href: "/services/ai-automation",
  },
  {
    label: "Cloud & IT Infrastructure",
    href: "/services/cloud-infrastructure",
  },
  {
    label: "Cybersecurity Solutions",
    href: "/services/cybersecurity",
  },
  {
    label: "Hardware & Networking",
    href: "/services/hardware-networking",
  },
  {
    label: "IT Support & AMC",
    href: "/services/it-support-amc",
  },
  {
    label: "Software Testing & QA",
    href: "/services/software-testing-qa",
  },
  {
    label: "IT Consulting",
    href: "/services/it-consulting",
  },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Technologies", href: "/technologies" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Final-Year Projects", href: "/final-year-projects" },
  { label: "Internships", href: "/internship" },
  { label: "Contact Us", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Disclaimer", href: "/disclaimer" },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-200 bg-gray-50 text-gray-700 transition-colors duration-300 dark:border-white/10 dark:bg-slate-950 dark:text-slate-300">

      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-10">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

          {/* Company Information */}
          <div>
            <Link
              href="/"
              aria-label="ITE Tech Solutions Home"
              className="inline-block"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                ITE{" "}
                <span className="text-cyan-500">
                  Tech Solutions
                </span>
              </h2>
            </Link>

            <p className="mt-5 text-sm leading-7 text-gray-600 dark:text-slate-400">
              Transforming Ideas into Digital Solutions through
              Software Development, Web & App Development,
              AI & Automation, Cybersecurity, Cloud Infrastructure
              and IT Consulting.
            </p>

            <p className="mt-5 text-sm font-semibold tracking-widest text-cyan-600 dark:text-cyan-400">
              CODE. INNOVATE. ELEVATE.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-gray-900 dark:text-white">
              Our Services
            </h3>

            <div className="flex flex-col gap-3">
              {services.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="group flex items-center gap-2 text-sm text-gray-600 transition-colors hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400"
                >
                  <span>{service.label}</span>

                  <ArrowUpRight
                    size={14}
                    className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-gray-900 dark:text-white">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-600 transition-colors hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <h3 className="mb-4 mt-8 text-lg font-bold text-gray-900 dark:text-white">
              Legal
            </h3>

            <div className="flex flex-col gap-3">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-600 transition-colors hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-gray-900 dark:text-white">
              Get in Touch
            </h3>

            <div className="flex flex-col gap-5">

              {/* Email */}
              <a
                href="mailto:itetechsolutions17@gmail.com"
                className="flex items-start gap-3 text-sm text-gray-600 transition-colors hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400"
              >
                <Mail
                  size={19}
                  className="mt-0.5 shrink-0 text-cyan-500"
                />

                <span className="break-all">
                  itetechsolutions17@gmail.com
                </span>
              </a>

              {/* Phone */}
              <a
                href="tel:+919607522007"
                className="flex items-center gap-3 text-sm text-gray-600 transition-colors hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400"
              >
                <Phone
                  size={19}
                  className="shrink-0 text-cyan-500"
                />

                <span>+91 96075 22007</span>
              </a>

              {/* Address */}
              <a
                href="https://maps.google.com/?q=Harikrishna+Complex+Samarth+Nagar+New+Sangavi+Pimpri+Chinchwad"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View ITE Tech Solutions location on Google Maps"
                className="flex items-start gap-3 text-sm text-gray-600 transition-colors hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400"
              >
                <MapPin
                  size={19}
                  className="mt-0.5 shrink-0 text-cyan-500"
                />

                <span className="leading-6">
                  Harikrishna Complex, First Floor,
                  Main Road, Samarth Nagar,
                  New Sangavi, Pimpri-Chinchwad,
                  Maharashtra – 411027
                </span>
              </a>

            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919607522007"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with ITE Tech Solutions on WhatsApp"
              className="mt-7 inline-flex items-center justify-center rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.03] hover:bg-green-700"
            >
              Chat With Us on WhatsApp

              <ArrowUpRight
                size={16}
                className="ml-2"
              />
            </a>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 dark:border-white/10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-center sm:px-6 md:flex-row md:text-left lg:px-10">

          <p className="text-xs text-gray-500 dark:text-slate-500 sm:text-sm">
            © {new Date().getFullYear()} ITE Tech Solutions.
            All Rights Reserved.
          </p>

          <p className="text-xs text-gray-500 dark:text-slate-500 sm:text-sm">
            Designed & Developed by{" "}
            <Link
              href="/"
              className="font-semibold text-cyan-600 hover:underline dark:text-cyan-400"
            >
              ITE Tech Solutions
            </Link>
          </p>

        </div>
      </div>

    </footer>
  );
}