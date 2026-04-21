import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Target } from "lucide-react";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agentic AI Assessment Platform",
  description: "Enterprise system using orchestrated agents to assess organisational AI readiness and scoring maturity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-slate-800 dark:text-slate-100">
        <header className="sticky top-0 z-50 glass-panel border-b border-l-0 border-r-0 border-t-0 px-6 py-4 flex justify-between items-center bg-white/70 dark:bg-black/40">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg hover:opacity-80 transition">
            <Target className="text-brand-500 w-6 h-6" />
            <span>Agentic AI Assessor</span>
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium">
            <Link href="/" className="hover:text-brand-600 transition">Dashboard</Link>
            <Link href="/intake" className="text-brand-600 dark:text-brand-400 bg-brand-500/10 px-4 py-2 rounded-full hover:bg-brand-500/20 transition">New Assessment</Link>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
