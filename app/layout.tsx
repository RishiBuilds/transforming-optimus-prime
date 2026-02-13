import type { Metadata, Viewport } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const orbitron = Orbitron({
    subsets: ["latin"],
    variable: "--font-orbitron",
    display: "swap",
    preload: true,
    fallback: ["system-ui", "sans-serif"],
});

const rajdhani = Rajdhani({
    weight: ["300", "400", "500", "600", "700"],
    subsets: ["latin"],
    variable: "--font-rajdhani",
    display: "swap",
    preload: true,
    fallback: ["system-ui", "sans-serif"],
});

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    themeColor: "#0b0b0b",
};

export const metadata: Metadata = {
    title: "Optimus Prime | Cinematic Transformation",
    description: "A scroll-controlled cinematic experience showcasing the legendary transformation of Optimus Prime from truck to robot.",
    keywords: ["Optimus Prime", "Transformers", "Scroll Animation", "Cinematic Experience"],
    authors: [{ name: "Rishi" }],
    creator: "Rishi",
    openGraph: {
        title: "Optimus Prime | Cinematic Transformation",
        description: "Experience the legendary transformation through interactive scroll animation",
        type: "website",
        locale: "en_US",
    },
    twitter: {
        card: "summary_large_image",
        title: "Optimus Prime | Cinematic Transformation",
        description: "Experience the legendary transformation through interactive scroll animation",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${orbitron.variable} ${rajdhani.variable}`}>
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            </head>
            <body className="antialiased">
                <Navbar />
                {children}
                <Footer />
            </body>
        </html>
    );
}