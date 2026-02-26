import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "LyKos — Transaction Intelligence",
  description:
    "Transaction intelligence for a connected future. Elite signal, peace-of-mind, and next-gen security.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-[#050505]">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#050505] text-white/90 min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
