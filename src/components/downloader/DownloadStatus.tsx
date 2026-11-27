"use client";

import { DownloadStatus as Status } from "@/types/download";

interface Props {
  status: Status;
  error?: string | null;
}

export function DownloadStatus({ status, error }: Props) {
  if (status === "idle") return null;

  const messages: Record<string, string> = {
    validating: "Validating URL...",
    detecting: "Detecting platform...",
    processing: "Fetching video information...",
    error: error || "Something went wrong",
    "no-download": "No downloadable formats available for this video",
  };

  const isError = status === "error" || status === "no-download";

  return (
    <div
      className={`mt-4 rounded-xl px-4 py-3 text-sm text-center ${
        isError
          ? "bg-red-50 text-red-600 border border-red-100"
          : "bg-orange-50 text-orange-700 border border-orange-100"
      }`}
    >
      {status === "processing" || status === "validating" ? (
        <div className="flex items-center justify-center gap-2">
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span>{messages[status]}</span>
        </div>
      ) : (
        messages[status]
      )}
    </div>
  );
}