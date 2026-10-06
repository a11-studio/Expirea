import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Inter, Nunito_Sans } from "next/font/google";
import { rootMetadata } from "@/lib/metadata";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-fallback-display",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-fallback-rounded",
});

export const metadata: Metadata = rootMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${inter.variable} ${nunitoSans.variable}`}
    >
      <body className="min-h-full flex flex-col bg-surface font-sans text-brown">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
