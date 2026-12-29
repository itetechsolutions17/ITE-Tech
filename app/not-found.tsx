"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Home,
    MessageCircle,
    SearchX,
} from "lucide-react";

export default function NotFound() {
    return (
        <main className="relative flex min-h-[75vh] items-center justify-center overflow-hidden px-5 py-20">
            {/* Background Effects */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-blue-500/10 blur-[100px]" />
                <div className="absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-purple-500/10 blur-[100px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative mx-auto w-full max-w-2xl text-center"
            >
                {/* Icon */}
                <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-3xl border border-blue-500/20 bg-blue-500/10">
                    <SearchX className="h-10 w-10 text-blue-500" />
                </div>

                {/* 404 */}
                <h1 className="text-8xl font-extrabold tracking-tight text-blue-600 sm:text-9xl">
                    404
                </h1>

                <h2 className="mt-5 text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
                    Page Not Found
                </h2>

                <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-gray-600 dark:text-gray-400">
                    The page you are looking for may have been moved, deleted, or
                    temporarily unavailable. Let&apos;s get you back on track.
                </p>

                {/* Buttons */}
                <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-700"
                    >
                        <Home size={18} />
                        Back to Home
                    </Link>

                    <Link
                        href="/contact"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-7 py-3.5 font-semibold text-gray-800 transition hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:hover:border-blue-500 dark:hover:text-blue-400"
                    >
                        <MessageCircle size={18} />
                        Contact Us
                    </Link>
                </div>

                {/* Footer Text */}
                <div className="mt-12 border-t border-gray-200 pt-6 dark:border-gray-800">
                    <p className="text-sm font-semibold tracking-widest text-gray-500 dark:text-gray-400">
                        ITE TECH SOLUTIONS
                    </p>
                    <p className="mt-2 text-xs tracking-wide text-gray-400">
                        CODE. INNOVATE. ELEVATE.
                    </p>
                </div>
            </motion.div>
        </main>
    );
}