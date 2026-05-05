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
  metadataBase: new URL("https://plenioai.com"),
  title: "Plenio AI — Portfolio intelligence for enterprise execution",
  description:
    "Unify delivery, financial, and knowledge signals across Jira, GitHub, Confluence, and more into one conversational intelligence layer for PMOs and executives.",
  openGraph: {
    title: "Plenio AI — Portfolio intelligence for enterprise execution",
    description:
      "One operational truth layer across project, financial, engineering, and knowledge systems.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-canvas text-text font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-elevated focus:px-4 focus:py-2 focus:text-sm focus:text-text focus:ring-2 focus:ring-accent"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
