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
    processUrl(input);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInput(text.trim());
      }
    } catch {
      // Clipboard permission denied – user can still paste manually
    }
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

    // Force download
    const a = document.createElement("a");
    a.href = format.downloadUrl;
    a.download = ""; // let the browser decide the name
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

  return (
    <div className="w-full max-w-lg mx-auto">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <input
            type="text"                 // changed from "url" → more reliable
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste video URL here..."
            className="w-full px-4 py-3.5 pr-24 rounded-xl bg-muted/60 border border-border text-base placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-all"
            disabled={isLoading}
            autoComplete="off"
          />
          <button
            type="button"
            onClick={handlePaste}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-medium text-primary px-3 py-1.5 rounded-lg hover:bg-primary/10 transition-colors"
          >
            Paste
          </button>
        </div>

        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="w-full py-3.5 rounded-xl bg-primary text-white font-semibold text-base hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shadow-primary/20"
        >
          {isLoading ? "Processing..." : "Download"}
        </button>
      </form>

      <DownloadStatus status={status} error={error} />

      {status === "success" && videoInfo && (
        <div className="mt-2">
          <VideoPreview video={videoInfo} />
          <DownloadOptions
            formats={videoInfo.formats}
            onDownload={handleDownload}
          />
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