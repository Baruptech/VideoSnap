
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { NavigationLoader } from "@/components/layout/NavigationLoader";
import { Header } from "@/components/layout/Header";
import { BottomNavigation } from "@/components/layout/BottomNavigation";
import { ServiceWorkerRegistration } from "@/components/pwa/ServiceWorkerRegistration";
import { InstallPrompt } from "@/components/pwa/InstallPrompt";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://videosnap-ebon.vercel.app"),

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

  applicationName: "VideoSnap",

  appleWebApp: {
    capable: true,
    title: "VideoSnap",
    statusBarStyle: "default",
  },

  formatDetection: {
    telephone: false,
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://videosnap-ebon.vercel.app",
    siteName: "VideoSnap",
    title: "VideoSnap — Download Social Media Videos",
    description:
      "Fast, simple, and free video downloader for Facebook, TikTok, Instagram and more.",
    images: [
      {
        url: "/icons/icon-512.png",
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
    images: ["/icons/icon-512.png"],
  },

  icons: {
    icon: [
      {
        url: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#FF6500",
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
        <ServiceWorkerRegistration />

        <Header />

        <main className="flex-1 pb-20">
          {children}
        </main>

        <NavigationLoader />

        <BottomNavigation />

        <InstallPrompt />
      </body>
    </html>
  );
}
