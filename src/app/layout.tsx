import type { Metadata } from "next";
import { Montserrat, Open_Sans, Raleway } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const SITE_TITLE = "Mazen Altelbany | Network & Systems Engineer";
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
    siteName: "Mazen Altelbany — Portfolio",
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
      className={`${montserrat.variable} ${raleway.variable} ${openSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#E5E5E5] text-black selection:bg-black selection:text-white">
        {children}
      </body>
    </html>
  );
}
