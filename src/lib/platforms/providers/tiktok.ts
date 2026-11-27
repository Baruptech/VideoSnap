import { VideoProvider } from "../types";
import { VideoInfo, DownloadFormat } from "@/types/download";

interface TikWMResponse {
  code: number;
  msg: string;
  data?: {
    id: string;
    title?: string;
    cover?: string;
    origin_cover?: string;
    duration?: number;
    play?: string;      // usually clean / no-watermark
    wmplay?: string;    // with watermark
    hdplay?: string;    // HD when available
    music?: string;
    music_info?: {
      play?: string;
      title?: string;
      author?: string;
    };
    author?: {
      unique_id?: string;
      nickname?: string;
      avatar?: string;
    };
    play_count?: number;
    digg_count?: number;
  };
}

export const tiktokProvider: VideoProvider = {
  platform: "tiktok",
  name: "TikTok",

  canHandle(url: URL) {
    const host = url.hostname.toLowerCase();
    return (
      host.includes("tiktok.com") ||
      host.includes("vm.tiktok.com") ||
      host.includes("vt.tiktok.com")
    );
  },

  async getVideoInfo(url: URL): Promise<VideoInfo> {
    const apiUrl = "https://tikwm.com/api/";

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000); // 15s timeout

    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
          Accept: "application/json",
        },
        body: new URLSearchParams({
          url: url.toString(),
          hd: "1",
        }),
        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (!res.ok) {
        throw new Error(`TikTok provider returned ${res.status}`);
      }

      const json: TikWMResponse = await res.json();

      if (json.code !== 0 || !json.data) {
        throw new Error(json.msg || "Failed to fetch TikTok video information");
      }

      const data = json.data;
      const formats: DownloadFormat[] = [];

      // Prefer HD → clean play → watermarked
      if (data.hdplay) {
        formats.push({
          id: "tt_hd",
          label: "MP4 - HD (No Watermark)",
          quality: "HD",
          mimeType: "video/mp4",
          downloadUrl: data.hdplay,
        });
      }

      if (data.play) {
        formats.push({
          id: "tt_no_wm",
          label: "MP4 - No Watermark",
          quality: "High",
          mimeType: "video/mp4",
          downloadUrl: data.play,
        });
      }

      if (data.wmplay) {
        formats.push({
          id: "tt_wm",
          label: "MP4 - With Watermark",
          quality: "Standard",
          mimeType: "video/mp4",
          downloadUrl: data.wmplay,
        });
      }

      // Audio only (optional)
      const audioUrl = data.music || data.music_info?.play;
      if (audioUrl) {
        formats.push({
          id: "tt_audio",
          label: "MP3 - Audio Only",
          quality: "Audio",
          mimeType: "audio/mpeg",
          downloadUrl: audioUrl,
        });
      }

      if (formats.length === 0) {
        throw new Error("No downloadable formats found for this video");
      }

      const authorName =
        data.author?.nickname ||
        (data.author?.unique_id ? `@${data.author.unique_id}` : undefined);

      return {
        platform: "tiktok",
        title: data.title?.trim() || "TikTok Video",
        thumbnail: data.cover || data.origin_cover,
        author: authorName,
        duration: data.duration ? `${data.duration}s` : undefined,
        formats,
      };
    } catch (error: any) {
      clearTimeout(timeout);

      if (error.name === "AbortError") {
        throw new Error("TikTok request timed out. Please try again.");
      }

      // Re-throw with a clean message
      throw new Error(
        error.message || "Failed to process TikTok video. The video may be private or unavailable."
      );
    }
  },
};