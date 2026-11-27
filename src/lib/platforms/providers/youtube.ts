import { VideoProvider } from "../types";
import { VideoInfo, DownloadFormat } from "@/types/download";

export const youtubeProvider: VideoProvider = {
  platform: "youtube",
  name: "YouTube",

  canHandle(url: URL) {
    const host = url.hostname.toLowerCase();
    return host.includes("youtube.com") || host.includes("youtu.be");
  },

  async getVideoInfo(url: URL): Promise<VideoInfo> {
    const apiUrl = `https://freeapi.pro/api/alldl?url=${encodeURIComponent(url.toString())}`;

    const res = await fetch(apiUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      signal: AbortSignal.timeout(18000),
    });

    if (!res.ok) {
      throw new Error("YouTube service temporarily unavailable. Please try again later.");
    }

    const json = await res.json();

    if (!json.success || !json.mediaInfo?.videoUrl) {
      throw new Error(
        "Could not extract this YouTube video. It may be age-restricted, private, or currently unavailable."
      );
    }

    const info = json.mediaInfo;

    return {
      platform: "youtube",
      title: info.title || "YouTube Video",
      thumbnail: info.thumbnail || info.coverImage,
      author: info.author || undefined,
      formats: [
        {
          id: "yt_hd",
          label: "MP4 - High Quality",
          quality: "HD",
          mimeType: "video/mp4",
          downloadUrl: info.videoUrl,
        },
      ],
    };
  },
};