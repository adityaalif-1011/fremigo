import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ActiveViewProvider } from "@/components/ActiveViewContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Premigo.id — Marketplace Aplikasi Premium",
  description: "Cari, bandingkan, beli, dan pantau masa berlangganan aplikasi premium dalam satu platform.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <ActiveViewProvider>{children}</ActiveViewProvider>
      </body>
    </html>
  );
}
