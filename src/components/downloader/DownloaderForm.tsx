"use client";

import { useState } from "react";
import { useDownloader } from "@/hooks/useDownloader";
import { useDownloadHistory } from "@/hooks/useDownloadHistory";
import { DownloadStatus } from "./DownloadStatus";
import { VideoPreview } from "./VideoPreview";
import { DownloadOptions } from "./DownloadOptions";
import { DownloadHistory } from "./DownloadHistory";
import { DownloadFormat } from "@/types/download";

export function DownloaderForm() {
  const [input, setInput] = useState("");
  const { status, videoInfo, error, processUrl, reset } = useDownloader();
  const { addToHistory } = useDownloadHistory();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    processUrl(input.trim());
  };

  const handlePasteClick = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInput(text.trim());
      }
    } catch {
      const inputEl = document.getElementById("video-url-input") as HTMLInputElement;
      inputEl?.focus();
    }
  };

  const handleClear = () => {
    setInput("");
    reset();
  };

  const handleDownload = (format: DownloadFormat) => {
    if (videoInfo) {
      addToHistory({
        url: input,
        platform: videoInfo.platform,
        title: videoInfo.title,
        thumbnail: videoInfo.thumbnail,
      });
    }

    const a = document.createElement("a");
    a.href = format.downloadUrl;
    a.download = "";
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleReset = () => {
    setInput("");
    reset();
  };

  const isLoading = status === "processing" || status === "validating";
  const hasUrl = input.trim().length > 0;

  return (
    <div className="w-full max-w-lg mx-auto">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <input
            id="video-url-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste video URL here..."
            className="w-full px-4 py-3.5 pr-28 rounded-xl bg-muted/60 border border-border text-base placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-all"
            disabled={isLoading}
            autoComplete="off"
            spellCheck={false}
          />

          {/* Clear + Paste buttons */}
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            {hasUrl && (
              <button
                type="button"
                onClick={handleClear}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                title="Clear"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            )}

            <button
              type="button"
              onClick={handlePasteClick}
              className="text-xs font-medium text-primary px-3 py-1.5 rounded-lg hover:bg-primary/10 transition-colors"
            >
              Paste
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={!hasUrl || isLoading}
          className={`w-full py-3.5 rounded-xl font-semibold text-base transition-all shadow-sm
            ${
              hasUrl && !isLoading
                ? "bg-primary text-white hover:bg-primary/90 shadow-primary/20 cursor-pointer"
                : "bg-primary/40 text-white/80 cursor-not-allowed"
            }
          `}
        >
          {isLoading ? "Processing..." : "Download"}
        </button>
      </form>

      <DownloadStatus status={status} error={error} />

      {status === "success" && videoInfo && (
        <div className="mt-2">
          <VideoPreview video={videoInfo} />
          <DownloadOptions formats={videoInfo.formats} onDownload={handleDownload} />
          <button
            onClick={handleReset}
            className="mt-4 w-full text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Download another video
          </button>
        </div>
      )}

      {status === "no-download" && videoInfo && (
        <div className="mt-2">
          <VideoPreview video={videoInfo} />
          <button
            onClick={handleReset}
            className="mt-4 w-full text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Try another URL
          </button>
        </div>
      )}

      {(status === "idle" || status === "error") && <DownloadHistory />}
    </div>
  );
}