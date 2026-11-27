import { VideoProvider } from "../types";
import { VideoInfo, DownloadFormat } from "@/types/download";

export const instagramProvider: VideoProvider = {
  platform: "instagram",
  name: "Instagram",

  canHandle(url: URL) {
    return url.hostname.toLowerCase().includes("instagram.com");
  },

  async getVideoInfo(url: URL): Promise<VideoInfo> {
    const apiUrl = `https://freeapi.pro/api/alldl?url=${encodeURIComponent(url.toString())}`;

    const res = await fetch(apiUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      signal: AbortSignal.timeout(15000),
    });

    if (!res.ok) throw new Error("Instagram service temporarily unavailable");

    const json = await res.json();

    if (!json.success || !json.mediaInfo?.videoUrl) {
      throw new Error("Could not extract this Instagram Reel/Post. It may be private or a photo-only post.");
    }

    const info = json.mediaInfo;
    const formats: DownloadFormat[] = [
      {
        id: "ig_hd",
        label: "MP4 - High Quality",
        quality: "HD",
        mimeType: "video/mp4",
        downloadUrl: info.videoUrl,
      },
    ];

    return {
      platform: "instagram",
      title: info.title || "Instagram Reel",
      thumbnail: info.thumbnail || info.coverImage,
      author: info.author || undefined,
      formats,
    };
  },
};