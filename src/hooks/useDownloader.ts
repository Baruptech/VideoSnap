"use client";

import { useState, useCallback } from "react";
import { DownloadStatus, VideoInfo } from "@/types/download";
import { ApiResponse } from "@/types/api";

export function useDownloader() {
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<DownloadStatus>("idle");
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reset = useCallback(() => {
    setStatus("idle");
    setVideoInfo(null);
    setError(null);
  }, []);

  const processUrl = useCallback(async (inputUrl: string) => {
    const trimmed = inputUrl.trim();

    if (!trimmed) {
      setError("Please paste a video URL");
      setStatus("error");
      return;
    }

    setUrl(trimmed);
    setStatus("validating");
    setError(null);
    setVideoInfo(null);

    // Basic validation
    let parsed: URL;
    try {
      parsed = new URL(trimmed);
      if (!["http:", "https:"].includes(parsed.protocol)) {
        throw new Error("Invalid protocol");
      }
    } catch {
      setError("Please enter a valid URL (must start with https://)");
      setStatus("error");
      return;
    }

    setStatus("processing");

    try {
      const res = await fetch("/api/download", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: trimmed }),
      });

      const data: ApiResponse = await res.json();

      if (!data.success) {
        setError(data.error?.message || "Something went wrong");
        setStatus("error");
        return;
      }

      if (!data.data?.formats || data.data.formats.length === 0) {
        setVideoInfo(data.data);
        setStatus("no-download");
        return;
      }

      setVideoInfo(data.data);
      setStatus("success");
    } catch (err) {
      console.error("Download error:", err);
      setError("Failed to connect to the server. Please try again.");
      setStatus("error");
    }
  }, []);

  return {
    url,
    setUrl,
    status,
    videoInfo,
    error,
    processUrl,
    reset,
  };
}