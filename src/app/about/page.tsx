
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | VideoSnap",
  description:
    "Learn about VideoSnap, a simple, fast and free online video downloader for supported social media platforms.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-20">
      <h1 className="text-3xl sm:text-4xl font-bold text-[#2B0A68] mb-6">
        About VideoSnap
      </h1>
      <div className="prose prose-zinc max-w-none space-y-4 text-[#55516A] leading-relaxed">
        <p>
          VideoSnap is a simple, fast and free online tool designed to help users
          download publicly available videos from supported social media platforms
          with ease.
        </p>
        <p>
          Our mission is to make video downloading convenient and accessible through
          a clean, user-friendly experience that works across mobile devices,
          tablets and desktops. We continually work to improve VideoSnap, expand
          platform support and make the experience better for our users.
        </p>
        <p>
          With VideoSnap, you can simply paste a supported video link, explore
          available download options and save content for offline viewing where
          permitted by the content owner and applicable platform policies.
          No account is required.
        </p>
        <p>
          VideoSnap is committed to simplicity, accessibility and providing a
          straightforward experience for everyone.
        </p>
      </div>

      <p className="mt-10 text-sm text-[#55516A] text-center">
        Powered by{" "}
        <a
          href="https://baruptech.com.ng/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#FF6500] hover:text-[#2B0A68] hover:underline transition-colors"
        >
          BarupTech Solutions
        </a>
      </p>
    </div>
  );
}
