import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const services = [
  "Website & Web Development",
  "Custom Software Development",
  "Mobile App Development",
  "AI & Automation Solutions",
  "Cloud & IT Infrastructure",
  "Cybersecurity Solutions",
  "Hardware & Networking",
  "IT Support & AMC",
  "Software Testing & QA",
  "IT Consulting",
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
    <footer className="mt-20 border-t border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-slate-950 text-gray-700 dark:text-slate-300 transition-colors duration-300">

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Company Information */}
          <div>
            <Link href="/" className="inline-block">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                ITE <span className="text-cyan-500">Tech Solutions</span>
              </h2>
            </Link>

            <p className="mt-5 text-sm text-gray-600 dark:text-slate-400 leading-7">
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
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-5">
              Our Services
            </h3>

            <div className="flex flex-col gap-3">
              {services.map((service) => (
                <Link
                  key={service}
                  href="/services"
                  className="group flex items-center gap-2 text-sm text-gray-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                >
                  <span>{service}</span>
                  <ArrowUpRight
                    size={14}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-8 mb-4">
              Legal
            </h3>

            <div className="flex flex-col gap-3">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-5">
              Get in Touch
            </h3>

            <div className="flex flex-col gap-5">

              {/* Email */}
              <a
                href="mailto:itetechsolutions17@gmail.com"
                className="flex items-start gap-3 text-sm text-gray-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                <Mail
                  size={19}
                  className="shrink-0 mt-0.5 text-cyan-500"
                />

                <span className="break-all">
                  itetechsolutions17@gmail.com
                </span>
              </a>

              {/* Phone */}
              <a
                href="tel:+919607522007"
                className="flex items-center gap-3 text-sm text-gray-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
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
                className="flex items-start gap-3 text-sm text-gray-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                <MapPin
                  size={19}
                  className="shrink-0 mt-0.5 text-cyan-500"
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
              className="inline-flex items-center justify-center mt-7 rounded-xl bg-green-600 hover:bg-green-700 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.03]"
            >
              Chat With Us on WhatsApp
              <ArrowUpRight size={16} className="ml-2" />
            </a>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 dark:border-white/10">

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">

          <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-500">
            © {new Date().getFullYear()} ITE Tech Solutions.
            All Rights Reserved.
          </p>

          <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-500">
            Designed & Developed by{" "}
            <Link
              href="/"
              className="font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
            >
              ITE Tech Solutions
            </Link>
          </p>

        </div>
      </div>

    </footer>
  );
}