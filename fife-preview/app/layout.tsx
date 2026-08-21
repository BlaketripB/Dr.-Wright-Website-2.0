import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { siteConfig } from "@/lib/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${siteConfig.doctor} | Sports Chiropractor in Utah`,
  description:
    "Sports chiropractic care in Utah for athletes and weekend warriors. Injury rehab, soft-tissue therapy, dry needling and performance work from Dr. Colbey Fife, DC.",
};

export const viewport: Viewport = {
  themeColor: "#030913",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-navy-950 text-ink">
        {children}
      </body>
    </html>
  );
}
