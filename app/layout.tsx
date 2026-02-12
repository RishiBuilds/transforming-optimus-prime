import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
    subsets: ["latin"],
    variable: "--font-orbitron",
    display: "swap",
});

const rajdhani = Rajdhani({
    weight: ["300", "400", "500", "600", "700"],
    subsets: ["latin"],
    variable: "--font-rajdhani",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Optimus Prime | Cinematic Transformation",
    description: "A scroll-controlled cinematic experience showcasing the transformation of Optimus Prime.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${orbitron.variable} ${rajdhani.variable} antialiased`}>
                {children}
            </body>
        </html>
    );
}
