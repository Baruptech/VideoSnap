
import { VideoProvider } from "../types";
import { VideoInfo, DownloadFormat } from "@/types/download";

export const spotifyProvider: VideoProvider = {
  platform: "spotify",
  name: "Spotify",

  canHandle(url: URL) {
    const host = url.hostname.toLowerCase();
    return (
      host.includes("spotify.com") ||
      host.includes("open.spotify.com")
    );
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
      throw new Error("Spotify service temporarily unavailable");
    }

    const json = await res.json();

    if (!json.success || !json.mediaInfo) {
      throw new Error(
        "Could not extract this Spotify track. It may be private, region-locked, or unavailable."
      );
    }

    const info = json.mediaInfo;
    const formats: DownloadFormat[] = [];

    // Many free APIs return audio under different keys
    const mediaUrl =
      info.audioUrl ||
      info.videoUrl ||
      info.downloadUrl ||
      info.url;

    if (mediaUrl) {
      formats.push({
        id: "spotify_hq",
        label: "MP3 - High Quality",
        quality: "High",
        mimeType: "audio/mpeg",
        downloadUrl: mediaUrl,
      });
    }

    if (formats.length === 0) {
      throw new Error("No downloadable audio found for this Spotify track");
    }

    return {
      platform: "spotify",
      title: info.title || info.name || "Spotify Track",
      thumbnail: info.thumbnail || info.coverImage || info.cover,
      author: info.author || info.artist || info.artists?.[0],
      formats,
    };
  },
};
