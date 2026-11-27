import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the VideoSnap team.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-20">
      <h1 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
        Contact
      </h1>
      <p className="text-muted-foreground leading-relaxed mb-8">
        Have a question, feedback, or partnership inquiry? We&apos;d love to hear from you.
      </p>
      <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
        <p className="text-sm text-muted-foreground">
          Contact form will be added soon. For now you can reach us at{" "}
          <span className="font-medium text-secondary">hello@videosnap.app</span>
        </p>
      </div>
    </div>
  );
}
