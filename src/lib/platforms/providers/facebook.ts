import { VideoProvider } from "../types";
import { VideoInfo, DownloadFormat } from "@/types/download";

export const facebookProvider: VideoProvider = {
  platform: "facebook",
  name: "Facebook",

  canHandle(url: URL) {
    const host = url.hostname.toLowerCase();
    return (
      host.includes("facebook.com") ||
      host.includes("fb.watch") ||
      host.includes("fb.com")
    );
  },

  async getVideoInfo(url: URL): Promise<VideoInfo> {
    // Using a free public resolver (same style as TikTok)
    const apiUrl = `https://freeapi.pro/api/alldl?url=${encodeURIComponent(url.toString())}`;

    const res = await fetch(apiUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      signal: AbortSignal.timeout(15000),
    });

    if (!res.ok) throw new Error("Facebook service temporarily unavailable");

    const json = await res.json();

    if (!json.success || !json.mediaInfo?.videoUrl) {
      throw new Error("Could not extract this Facebook video. It may be private or restricted.");
    }

    const info = json.mediaInfo;
    const formats: DownloadFormat[] = [];

    if (info.videoUrl) {
      formats.push({
        id: "fb_hd",
        label: "MP4 - High Quality",
        quality: "HD",
        mimeType: "video/mp4",
        downloadUrl: info.videoUrl,
      });
    }

    if (formats.length === 0) {
      throw new Error("No downloadable formats found for this Facebook video");
    }

    return {
      platform: "facebook",
      title: info.title || "Facebook Video",
      thumbnail: info.thumbnail || info.coverImage,
      author: info.author || undefined,
      formats,
    };
  },
};
