import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navigation from "@/components/Navigation";
import localFont from "next/font/local";
import React from "react";

const geistHeading = Geist({
  subsets: ["latin"],
  variable: "--font-heading",
});

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bricolageSans = localFont({
  src: "../public/fonts/BricolageGrotesque-Variable.ttf",
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  title: "Bonface Maithya",
  description:
    "Bonface Maithya is a software engineer and web developer specializing in building modern web applications. Explore his portfolio, projects, and blog to learn more about his work and expertise.",
  keywords: [
    "Software Engineer",
    "Web Developer",
    "Fullstack Engineer",
    "Tech Enthusiast",
  ],
  authors: [{ name: "Bonface Maithya." }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full scrollbar-small font-sans antialiased scroll-smooth scroll-pt-20",
        geistSans.variable,
        geistMono.variable,
        inter.variable,
        geistHeading.variable,
        bricolageSans.variable,
      )}
    >
      <body className="min-h-full flex flex-col">
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
