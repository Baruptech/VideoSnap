import { VideoProvider } from "../types";
import { VideoInfo, DownloadFormat } from "@/types/download";

export const xProvider: VideoProvider = {
  platform: "x",
  name: "X (Twitter)",

  canHandle(url: URL) {
    const host = url.hostname.toLowerCase();
    return host.includes("twitter.com") || host.includes("x.com");
  },

  async getVideoInfo(url: URL): Promise<VideoInfo> {
    const apiUrl = `https://freeapi.pro/api/alldl?url=${encodeURIComponent(url.toString())}`;

    const res = await fetch(apiUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      signal: AbortSignal.timeout(15000),
    });

    if (!res.ok) throw new Error("X service temporarily unavailable");

    const json = await res.json();

    if (!json.success || !json.mediaInfo?.videoUrl) {
      throw new Error("Could not extract this X video. It may be private or deleted.");
    }

    const info = json.mediaInfo;

    return {
      platform: "x",
      title: info.title || "X Video",
      thumbnail: info.thumbnail || info.coverImage,
      author: info.author || undefined,
      formats: [
        {
          id: "x_hd",
          label: "MP4 - High Quality",
          quality: "HD",
          mimeType: "video/mp4",
          downloadUrl: info.videoUrl,
        },
      ],
    };
  },
};