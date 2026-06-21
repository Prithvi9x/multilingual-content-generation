import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  title: "Multilingual Content Generator | AI Studio",
  description: "Translate and adapt content across languages and tones with cultural awareness.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-[hsl(var(--background))] text-white min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
