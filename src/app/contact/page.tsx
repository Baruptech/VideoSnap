
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | VideoSnap",
  description:
    "Contact VideoSnap for support, feedback, questions, or partnership inquiries.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-20">
      <h1 className="text-3xl sm:text-4xl font-bold text-secondary mb-6">
        Contact Us
      </h1>
      <p className="text-muted-foreground leading-relaxed mb-8">
        Have a question, feedback, or partnership inquiry? We&apos;re always happy to hear from you. Get in touch with the VideoSnap team and we&apos;ll do our best to assist you.
      </p>
      <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
        <p className="text-sm text-muted-foreground">
          We&apos;re here to help with your questions, feedback, and suggestions. Contact us at{" "}
          <span className="font-medium text-secondary">baruptech@gmail.com</span>
        </p>
      </div>

      <p className="mt-10 text-sm text-muted-foreground text-center">
        Powered by{" "}
        <a
          href="https://baruptech.com.ng/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-secondary hover:underline"
        >
          BarupTech Solutions
        </a>
      </p>
    </div>
  );
}
