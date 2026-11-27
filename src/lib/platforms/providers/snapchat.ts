import { VideoProvider } from "../types";
import { VideoInfo, DownloadFormat } from "@/types/download";

export const snapchatProvider: VideoProvider = {
  platform: "snapchat",
  name: "Snapchat",

  canHandle(url: URL) {
    return url.hostname.toLowerCase().includes("snapchat.com");
  },

  async getVideoInfo(url: URL): Promise<VideoInfo> {
    const apiUrl = `https://freeapi.pro/api/alldl?url=${encodeURIComponent(url.toString())}`;

    const res = await fetch(apiUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      signal: AbortSignal.timeout(15000),
    });

    if (!res.ok) {
      throw new Error("Snapchat service temporarily unavailable");
    }

    const json = await res.json();

    if (!json.success || !json.mediaInfo?.videoUrl) {
      throw new Error(
        "Could not extract this Snapchat video. Make sure the link is public and still available."
      );
    }

    const info = json.mediaInfo;

    return {
      platform: "snapchat",
      title: info.title || "Snapchat Video",
      thumbnail: info.thumbnail || info.coverImage,
      author: info.author || undefined,
      formats: [
        {
          id: "snap_hd",
          label: "MP4 - High Quality",
          quality: "HD",
          mimeType: "video/mp4",
          downloadUrl: info.videoUrl,
        },
      ],
    };
  },
};