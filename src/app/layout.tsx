import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_TITLE = "Mazen Altelbany | Network & Systems Engineering Portfolio";
const SITE_DESCRIPTION =
  "Information Engineering & Technology student at GUC, 3× Cisco CCNA certified, specializing in QoS network engineering, Docker/Zero-Trust homelab infrastructure, and AI automation systems.";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Mazen Mohamed Hamdy",
    "Mazen Altelbany",
    "GUC",
    "German University in Cairo",
    "CCNA",
    "Network Engineering",
    "Docker",
    "QoS",
    "Portfolio",
    "Cairo Egypt",
  ],
  authors: [{ name: "Mazen Mohamed Hamdy" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Mazen Altelbany — Engineering Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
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
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#07090e] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-100">
        {children}
      </body>
    </html>
  );
}
