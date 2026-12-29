import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import SiteShell from "@/components/SiteShell";
import { ThemeProvider } from "next-themes";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://itetechsolutions.com"),

  title: {
    default:
      "ITE Tech Solutions | Website, Software & IT Services in Pune",
    template: "%s | ITE Tech Solutions",
  },

  description:
    "ITE Tech Solutions provides website development, custom software, mobile applications, AI automation, cloud infrastructure, cybersecurity and IT support services in Pune and PCMC.",

  applicationName: "ITE Tech Solutions",

  keywords: [
    "ITE Tech Solutions",
    "Innovative Tech Engineers",
    "Website Development Pune",
    "Website Development PCMC",
    "Software Development Pune",
    "Custom Software Development",
    "Mobile App Development Pune",
    "AI Automation Solutions",
    "Cloud Infrastructure Services",
    "Cybersecurity Services Pune",
    "Hardware and Networking",
    "IT Support and AMC",
    "Software Testing and QA",
    "IT Consulting Pune",
    "Final Year Engineering Projects",
    "Engineering Project Development",
    "Business Website Development",
  ],

  authors: [
    {
      name: "ITE Tech Solutions",
      url: "https://itetechsolutions.com",
    },
  ],

  creator: "ITE Tech Solutions",
  publisher: "ITE Tech Solutions",

  alternates: {
    canonical: "https://itetechsolutions.com",
  },

  openGraph: {
    title: "ITE Tech Solutions | Digital & IT Solutions",
    description:
      "Building modern websites, custom software, mobile applications and innovative IT solutions for businesses and organizations.",
    url: "https://itetechsolutions.com",
    siteName: "ITE Tech Solutions",
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: "/projects/logo-light.png",
        width: 512,
        height: 512,
        alt: "ITE Tech Solutions - Innovative Tech Engineers",
      },
    ],
  },

  twitter: {
    card: "summary",
    title: "ITE Tech Solutions | Digital & IT Solutions",
    description:
      "Website development, software solutions, AI automation, cybersecurity and IT services by ITE Tech Solutions.",
    images: ["/projects/logo-light.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/projects/logo.ico",
    shortcut: "/projects/logo.ico",
    apple: "/projects/logo-light.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-gray-900 transition-colors duration-500 dark:bg-[#0b1120] dark:text-white">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SiteShell>{children}</SiteShell>

          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}