import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about VideoSnap — the fast and free social media video downloader.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-20">
      <h1 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
        About VideoSnap
      </h1>
      <div className="prose prose-zinc max-w-none space-y-4 text-muted-foreground leading-relaxed">
        <p>
          VideoSnap is a modern, free web application that lets you download public videos
          from popular social media platforms quickly and easily.
        </p>
        <p>
          Our goal is to provide a clean, mobile-friendly experience with strong security
          practices and a modular architecture that can grow with new platforms over time.
        </p>
        <p>
          We believe in simplicity: paste a link, get the video. No account required.
        </p>
      </div>
    </div>
  );
}
