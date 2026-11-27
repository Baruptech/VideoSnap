import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "VideoSnap Privacy Policy — how we handle your data.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-20">
      <h1 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
        Privacy Policy
      </h1>
      <div className="space-y-6 text-muted-foreground leading-relaxed">
        <p>
          VideoSnap is designed with privacy in mind. We do not require user accounts
          and we minimize the data we collect.
        </p>
        <h2 className="text-xl font-semibold text-secondary pt-2">What we collect</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>URLs you submit for processing (processed server-side and not stored permanently)</li>
          <li>Basic technical logs for security and rate-limiting</li>
          <li>Download history is stored only in your browser (local storage)</li>
        </ul>
        <h2 className="text-xl font-semibold text-secondary pt-2">What we don&apos;t do</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>We do not create user accounts or profiles in the initial release</li>
          <li>We do not permanently host the videos you download</li>
          <li>We do not sell your data</li>
        </ul>
        <p className="pt-4 text-sm">
          This is a preliminary policy and will be expanded before public launch.
        </p>
      </div>
    </div>
  );
}
