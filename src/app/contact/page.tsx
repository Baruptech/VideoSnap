
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | VideoSnap",
  description:
    "Contact the VideoSnap team for support, feedback, questions or partnership inquiries.",
};

export default function ContactPage() {
  return (
    <main className="min-h-[80vh] flex flex-col">
      <div className="mx-auto w-full max-w-2xl px-4 sm:px-6 py-16 sm:py-24 flex-1">
        <div className="mb-10">
          <span className="text-sm font-medium text-primary">
            Get in touch
          </span>

          <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-secondary">
            Contact us
          </h1>

          <p className="mt-4 text-muted-foreground leading-7">
            Have a question, suggestion or feedback? We&apos;re always happy
            to hear from you. Reach out to our team and we&apos;ll get back
            to you as soon as possible.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </div>

            <div className="min-w-0">
              <h2 className="text-lg font-semibold text-secondary">
                Email support
              </h2>

              <p className="mt-2 text-sm text-muted-foreground leading-6">
                For questions, support, feedback or business inquiries,
                send us an email.
              </p>

              <a
                href="mailto:baruptech@mail.com"
                className="mt-4 inline-block text-sm font-semibold text-primary hover:underline break-all"
              >
                baruptech@mail.com
              </a>
            </div>
          </div>
        </div>

        <p className="mt-8 text-sm text-muted-foreground leading-6">
          We appreciate your feedback and are always working to make
          VideoSnap better for everyone.
        </p>
      </div>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} VideoSnap. All rights reserved.
          </p>

          <p className="text-sm text-muted-foreground">
            Powered by{" "}
            <a
              href="https://baruptech.com.ng/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-secondary hover:text-primary transition-colors"
            >
              BarupTech Solutions
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
