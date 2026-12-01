
import { VideoProvider } from "../types";
import { VideoInfo, DownloadFormat } from "@/types/download";

export const audiomackProvider: VideoProvider = {
  platform: "audiomack",
  name: "Audiomack",

  canHandle(url: URL) {
    return url.hostname.toLowerCase().includes("audiomack.com");
  },

  async getVideoInfo(url: URL): Promise<VideoInfo> {
    const apiUrl = `https://freeapi.pro/api/alldl?url=${encodeURIComponent(
      url.toString()
    )}`;

    const res = await fetch(apiUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      signal: AbortSignal.timeout(18000),
    });

    if (!res.ok) {
      throw new Error("Audiomack service temporarily unavailable");
    }

    const json = await res.json();

    if (!json.success || !json.mediaInfo) {
      throw new Error(
        "Could not extract this Audiomack track. It may be private or unavailable."
      );
    }

    const info = json.mediaInfo;
    const formats: DownloadFormat[] = [];

    const mediaUrl =
      info.audioUrl ||
      info.videoUrl ||
      info.downloadUrl ||
      info.url;

    if (mediaUrl) {
      formats.push({
        id: "audiomack_hq",
        label: "MP3 - High Quality",
        quality: "High",
        mimeType: "audio/mpeg",
        downloadUrl: mediaUrl,
      });
    }

    if (formats.length === 0) {
      throw new Error("No downloadable audio found for this Audiomack track");
    }

    return {
      platform: "audiomack",
      title: info.title || info.name || "Audiomack Track",
      thumbnail: info.thumbnail || info.coverImage || info.cover,
      author: info.author || info.artist || info.artists?.[0],
      formats,
    };
  },
};
