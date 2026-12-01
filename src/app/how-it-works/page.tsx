import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How it works | VideoSnap",
  description:
    "Learn how to download videos from Facebook, TikTok, Instagram, X, YouTube and more using VideoSnap in just a few simple steps.",
};

export default function HowItWorksPage() {
  const steps = [
    {
      number: "1",
      title: "Copy the video link",
      description:
        "Open the video on Facebook, TikTok, Instagram, X, YouTube or any supported platform and copy its link.",
    },
    {
      number: "2",
      title: "Paste the link",
      description:
        "Go to VideoSnap and paste the copied link into the input box on the homepage.",
    },
    {
      number: "3",
      title: "Click Download",
      description:
        "Press the Download button. VideoSnap will detect the platform and fetch available download options.",
    },
    {
      number: "4",
      title: "Choose quality & save",
      description:
        "Select your preferred quality and format, then save the video to your device.",
    },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-20">
      <h1 className="text-3xl sm:text-4xl font-bold text-[#2B0A68] mb-4">
        How it works
      </h1>
      <p className="text-muted-foreground leading-relaxed mb-10">
        Downloading videos with VideoSnap is simple, fast and free. Follow these
        four easy steps.
      </p>

      <div className="space-y-6">
        {steps.map((step) => (
          <div
            key={step.number}
            className="flex gap-4 p-5 rounded-2xl border border-border bg-white shadow-sm"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#FF6500] text-white flex items-center justify-center font-bold text-lg">
              {step.number}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[#2B0A68] mb-1">
                {step.title}
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 p-5 rounded-2xl bg-[#2B0A68]/5 border border-[#2B0A68]/10">
        <p className="text-sm text-[#2B0A68] leading-relaxed">
          <strong>Tip:</strong> VideoSnap works best with public videos. Private
          or restricted content cannot be downloaded.
        </p>
      </div>
    </div>
  );
}