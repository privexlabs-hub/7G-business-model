import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation, Footer } from "./components/navigation";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "7G — Next-Generation Connectivity & Engineering Platform",
  description:
    "7G engineers 7G-ready infrastructure, terahertz communication, quantum-secured networking, holographic MIMO, AI-native RAN, and semantic communication. Transparent pricing, education you can trust.",
  openGraph: {
    title: "7G — Next-Generation Connectivity & Engineering Platform",
    description: "Build 7G-ready systems. Learn post-6G engineering. Join a community. Transparent engineering and education for African and international clients.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: React.PropsWithChildren) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col antialiased selection:bg-neon selection:text-black">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
