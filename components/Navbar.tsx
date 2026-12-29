"use client";

import { useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Phone, Mail } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

function useMounted() {
  return useSyncExternalStore(
    () => () => { },
    () => true,
    () => false
  );
}

const navContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.1,
    },
  },
};

const navItem = {
  hidden: { opacity: 0, y: -12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const,
    },
  },
};

interface NavbarProps {
  isIntroComplete?: boolean;
}

export default function Navbar({
  isIntroComplete = true,
}: NavbarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const { theme } = useTheme();
  const mounted = useMounted();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/final-year-projects" },
    { name: "Technologies", path: "/technologies" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Internships", path: "/internship" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-gray-200 dark:border-white/10 bg-white/95 dark:bg-[#081120]/95 backdrop-blur-xl transition-colors duration-300">

      {/* Desktop Contact Bar */}
      <div className="hidden lg:block border-b border-gray-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 py-2 flex justify-end items-center gap-7 text-xs text-gray-600 dark:text-gray-300">

          <a
            href="tel:+919607522007"
            className="flex items-center gap-2 hover:text-cyan-500 transition"
          >
            <Phone size={14} />
            +91 96075 22007
          </a>

          <a
            href="mailto:itetechsolutions17@gmail.com"
            className="flex items-center gap-2 hover:text-cyan-500 transition"
          >
            <Mail size={14} />
            itetechsolutions17@gmail.com
          </a>

        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 lg:px-16 py-4">

        {/* Logo */}
        <Link
          id="navbar-logo-target"
          href="/"
          className="flex items-center gap-3"
        >
          {mounted ? (
            <Image
              src={
                theme === "dark"
                  ? "/projects/logo-dark.png"
                  : "/projects/logo-light.png"
              }
              alt="ITE Tech Solutions"
              width={45}
              height={45}
              priority
              className="drop-shadow-[0_0_10px_rgba(59,130,246,0.6)] transition-all duration-300"
            />
          ) : (
            <div className="w-[45px] h-[45px]" />
          )}

          <span className="text-lg lg:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Tech Solutions
          </span>
        </Link>

        {/* Desktop Navigation */}
        <motion.nav
          className="hidden lg:flex gap-5 xl:gap-6 text-sm font-medium"
          variants={navContainer}
          initial="hidden"
          animate={isIntroComplete ? "visible" : "hidden"}
        >
          {navItems.map((item) => (
            <motion.div key={item.path} variants={navItem}>
              <Link
                href={item.path}
                className={`group relative transition ${pathname === item.path
                    ? "text-blue-400"
                    : "text-gray-700 dark:text-gray-300 hover:text-blue-400"
                  }`}
              >
                {item.name}

                <span
                  className={`absolute left-0 -bottom-1 h-[2px] bg-blue-400 transition-all duration-300 ${pathname === item.path
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                    }`}
                />
              </Link>
            </motion.div>
          ))}
        </motion.nav>

        {/* Desktop Actions */}
        <motion.div
          className="hidden lg:flex items-center gap-4"
          initial={{ opacity: 0, y: -10 }}
          animate={
            isIntroComplete
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: -10 }
          }
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <ThemeToggle />

          <Link
            href="/contact"
            className="px-5 py-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-medium text-sm hover:scale-105 transition shadow-sm"
          >
            Book Consultation
          </Link>
        </motion.div>

        {/* Mobile Actions */}
        <div className="lg:hidden flex items-center gap-3">
          <ThemeToggle />

          <button
            className="text-gray-900 dark:text-white text-2xl p-1 focus:outline-none"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white dark:bg-[#081120] border-t border-gray-200 dark:border-white/10 shadow-lg">
          <div className="flex flex-col px-6 py-4 space-y-4">

            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setIsOpen(false)}
                className={`font-medium ${pathname === item.path
                    ? "text-blue-400"
                    : "text-gray-700 dark:text-gray-300 hover:text-blue-400"
                  }`}
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold text-center py-3 rounded-full hover:opacity-95 transition"
            >
              Book Consultation
            </Link>

            {/* Mobile Contact Details */}
            <div className="border-t border-gray-200 dark:border-white/10 pt-4 space-y-4">

              <a
                href="tel:+919607522007"
                className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300"
              >
                <Phone size={17} className="text-cyan-500" />
                +91 96075 22007
              </a>

              <a
                href="mailto:itetechsolutions17@gmail.com"
                className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300 break-all"
              >
                <Mail size={17} className="shrink-0 text-cyan-500" />
                itetechsolutions17@gmail.com
              </a>

            </div>
          </div>
        </div>
      )}
    </header>
  );
}