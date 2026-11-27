"use client";

import { DownloadFormat } from "@/types/download";

interface Props {
  formats: DownloadFormat[];
  onDownload?: (format: DownloadFormat) => void;
}

export function DownloadOptions({ formats, onDownload }: Props) {
  if (!formats.length) return null;

  return (
    <div className="mt-4 space-y-2">
      <p className="text-sm font-medium text-secondary mb-3">
        Available formats
      </p>

      {formats.map((format) => (
        <button
          key={format.id}
          onClick={() => {
            if (onDownload) {
              onDownload(format);
            } else {
              // Direct download
              const a = document.createElement("a");
              a.href = format.downloadUrl;
              a.download = "";
              a.target = "_blank";
              a.rel = "noopener noreferrer";
              a.click();
            }
          }}
          className="w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border border-border bg-white hover:border-primary/40 hover:bg-orange-50/50 transition-colors text-left"
        >
          <div className="min-w-0">
            <p className="font-medium text-secondary text-sm">
              {format.label}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {format.quality}
              {format.filesize ? ` • ${format.filesize}` : ""}
              {format.mimeType ? ` • ${format.mimeType}` : ""}
            </p>
          </div>

          <div className="flex-shrink-0 w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" x2="12" y1="15" y2="3" />
            </svg>
          </div>
        </button>
      ))}
    </div>
  );
}