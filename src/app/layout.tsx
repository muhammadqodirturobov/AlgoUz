import type { Metadata } from "next";
import { Inter } from "next/font/google";
import AppShell from "@/components/AppShell";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AlgoUZ — Computer Science & Algorithm Platform",
    template: "%s | AlgoUZ",
  },
  description:
    "Interactive algorithm, machine learning, and computer science education platform in Uzbek, Russian, and English.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className="dark">
      <body
        className={`${inter.variable} font-sans antialiased bg-slate-950 text-white`}
      >
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
