"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import WebsiteProtection from "../components/security/WebsiteProtection";

interface SiteShellProps {
    children: React.ReactNode;
}

export default function SiteShell({ children }: SiteShellProps) {
    return (
        <>
            <Navbar isIntroComplete={true} />

            <main className="pt-24">
                {children}
            </main>

            <Footer />
            <WhatsAppButton />
            <WebsiteProtection />
        </>
    );
}