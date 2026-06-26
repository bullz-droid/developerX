import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ArchiTrack 2026 – Construction & Architecture OS",
    template: "%s | ArchiTrack 2026",
  },
  description:
    "Africa's leading enterprise platform for Architecture, Engineering, Construction and Project Consultancy firms. Manage projects, teams, finance and site operations in one powerful workspace.",
  keywords: [
    "architecture software",
    "construction management",
    "project management",
    "BIM",
    "quantity surveying",
    "East Africa",
    "Kenya",
  ],
  authors: [{ name: "ArchiTrack Technologies" }],
  creator: "ArchiTrack Technologies",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "https://architrack.co.ke"
  ),
  openGraph: {
    type: "website",
    locale: "en_KE",
    title: "ArchiTrack 2026",
    description: "Africa's leading construction project operating system",
    siteName: "ArchiTrack 2026",
  },
  twitter: {
    card: "summary_large_image",
    title: "ArchiTrack 2026",
    description: "Africa's leading construction project operating system",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0B132B" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
