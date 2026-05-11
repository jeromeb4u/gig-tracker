import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "GigTracker — Track time. Send invoices. Get paid.",
  description:
    "The last timesheet app you'll ever need. Track hours, generate professional invoices, and get paid — without touching a spreadsheet.",
  keywords: [
    "freelance timesheet",
    "invoice generator",
    "time tracker",
    "freelancer tool",
    "invoice app",
  ],
  openGraph: {
    title: "GigTracker — Track time. Send invoices. Get paid.",
    description:
      "The last timesheet app you'll ever need. Track hours, generate professional invoices, and get paid — without touching a spreadsheet.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="bg-background text-text antialiased">{children}</body>
    </html>
  );
}