"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface PreloaderProps {
    onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const completedRef = useRef(false);

    const [visible, setVisible] = useState(true);
    const [phase, setPhase] = useState<"video" | "logo">("video");

    const [target, setTarget] = useState<{
        left: number;
        top: number;
    } | null>(null);

    const finish = useCallback(() => {
        if (completedRef.current) return;

        completedRef.current = true;
        setVisible(false);
    }, []);

    useEffect(() => {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reducedMotion) {
            finish();
            return;
        }

        const fallbackTimer = window.setTimeout(finish, 12000);

        return () => window.clearTimeout(fallbackTimer);
    }, [finish]);

    const handleVideoEnd = () => {
        const logo = document
            .getElementById("navbar-logo-target")
            ?.querySelector("img");

        if (!logo) {
            finish();
            return;
        }

        const rect = logo.getBoundingClientRect();

        setTarget({
            left: rect.left + rect.width / 2,
            top: rect.top + rect.height / 2,
        });

        setPhase("logo");
    };

    const handleVideoError = () => {
        finish();
    };

    const handleVideoCanPlay = () => {
        videoRef.current?.play().catch(() => finish());
    };

    return (
        <AnimatePresence onExitComplete={onComplete}>
            {visible && (
                <motion.div
                    key="ite-preloader"
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-white"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                >
                    {phase === "video" && (
                        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-white">

                            {/* Mobile Background Fill */}
                            {/* Blurred Background Fill - All Screen Sizes */}
                            <video
                                autoPlay
                                muted
                                playsInline
                                loop
                                className="absolute inset-0 h-full w-full object-cover scale-125 blur-2xl opacity-60"
                                aria-hidden="true">
                                <source src="/videos/ite-intro.mp4" type="video/mp4" />
                            </video>

                            {/* Original Video */}
                            <video
                                ref={videoRef}
                                autoPlay
                                muted
                                playsInline
                                preload="auto"
                                onEnded={handleVideoEnd}
                                onError={handleVideoError}
                                onCanPlay={handleVideoCanPlay}
                                className="relative z-10 h-full w-full object-contain"
                            >
                                <source src="/videos/ite-intro.mp4" type="video/mp4" />
                            </video>

                        </div>
                    )}

                    {phase === "logo" && target && (
                        <motion.img
                            src="/projects/logo-light.png"
                            alt="ITE Tech Solutions"
                            initial={{
                                position: "fixed",
                                left: "50%",
                                top: "50%",
                                x: "-50%",
                                y: "-50%",
                                width: 120,
                                height: 120,
                            }}
                            animate={{
                                left: target.left,
                                top: target.top,
                                x: "-50%",
                                y: "-50%",
                                width: 45,
                                height: 45,
                            }}
                            transition={{
                                duration: 1.2,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            onAnimationComplete={finish}
                            className="object-contain"
                        />
                    )}
                </motion.div>
            )
            }
        </AnimatePresence >
    );
}