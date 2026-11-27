import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NavigationLoader } from "@/components/NavigationLoader";
import { Header } from "@/components/layout/Header";
import { BottomNavigation } from "@/components/layout/BottomNavigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "VideoSnap — Download Social Media Videos",
    template: "%s | VideoSnap",
  },
  description:
    "Fast, simple, and free video downloader for Facebook, TikTok, Instagram and more. Paste a link and download in seconds.",
  keywords: [
    "video downloader",
    "social media downloader",
    "tiktok downloader",
    "facebook video download",
    "instagram reels download",
    "VideoSnap",
  ],
  authors: [{ name: "VideoSnap" }],
  creator: "VideoSnap",
  metadataBase: new URL("https://videosnap.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://videosnap.app",
    siteName: "VideoSnap",
    title: "VideoSnap — Download Social Media Videos",
    description:
      "Fast, simple, and free video downloader for Facebook, TikTok, Instagram and more.",
    images: [
      {
        url: "/images/logo.png",
        width: 512,
        height: 512,
        alt: "VideoSnap Logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "VideoSnap — Download Social Media Videos",
    description:
      "Fast, simple, and free video downloader for Facebook, TikTok, Instagram and more.",
    images: ["/images/logo.png"],
  },
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        
        <Header />
        <main className="flex-1 pb-20">{children}</main>
         <NavigationLoader />
        <BottomNavigation />
      </body>
    </html>
  );
}
