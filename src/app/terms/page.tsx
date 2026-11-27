import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "VideoSnap Terms of Service.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-20">
      <h1 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
        Terms of Service
      </h1>
      <div className="space-y-6 text-muted-foreground leading-relaxed">
        <p>
          By using VideoSnap you agree to the following terms.
        </p>
        <h2 className="text-xl font-semibold text-secondary pt-2">Acceptable use</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>Only download content that you have the right to download</li>
          <li>Do not use the service to bypass private content, DRM, or access controls</li>
          <li>Do not abuse the service with excessive automated requests</li>
        </ul>
        <h2 className="text-xl font-semibold text-secondary pt-2">Disclaimer</h2>
        <p>
          VideoSnap provides tools for accessing publicly available media. Users are
          solely responsible for ensuring their use complies with the terms of the
          source platforms and applicable copyright laws.
        </p>
        <p className="pt-4 text-sm">
          These terms are preliminary and will be refined before public launch.
        </p>
      </div>
    </div>
  );
}
