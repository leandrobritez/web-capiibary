import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Capiibary - Sitio Web Minimalista",
    template: "%s | Capiibary"
  },
  description: "Sitio web minimalista y moderno desarrollado con Next.js y Tailwind CSS",
  keywords: ["web", "minimalista", "design", "next.js", "tailwind"],
  authors: [{ name: "Leandro Britez" }],
  creator: "Leandro Britez",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://capiibary.com",
    siteName: "Capiibary",
    title: "Capiibary - Sitio Web Minimalista",
    description: "Sitio web minimalista y moderno desarrollado con Next.js y Tailwind CSS",
  },
  twitter: {
    card: "summary_large_image",
    title: "Capiibary - Sitio Web Minimalista",
    description: "Sitio web minimalista y moderno desarrollado con Next.js y Tailwind CSS",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-white`}
      >
        <div className="relative flex min-h-screen flex-col bg-white">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
