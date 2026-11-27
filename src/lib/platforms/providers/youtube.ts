import { VideoProvider } from "../types";
import { VideoInfo } from "@/types/download";

export const youtubeProvider: VideoProvider = {
  platform: "youtube",
  name: "YouTube",

  canHandle(url: URL) {
    const host = url.hostname.toLowerCase();
    return host.includes("youtube.com") || host.includes("youtu.be");
  },

  async getVideoInfo(url: URL): Promise<VideoInfo> {
    return {
      platform: "youtube",
      title: "Sample YouTube Video",
      thumbnail: "https://picsum.photos/seed/youtube/640/360",
      author: "YouTube Channel",
      formats: [
        {
          id: "yt_1080",
          label: "MP4 - 1080p",
          quality: "1080p",
          mimeType: "video/mp4",
          downloadUrl: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
          filesize: "12.5 MB",
        },
        {
          id: "yt_720",
          label: "MP4 - 720p",
          quality: "720p",
          mimeType: "video/mp4",
          downloadUrl: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
          filesize: "6.8 MB",
        },
        {
          id: "yt_audio",
          label: "MP3 - Audio Only",
          quality: "Audio",
          mimeType: "audio/mpeg",
          downloadUrl: "https://samplelib.com/lib/preview/mp3/sample-3s.mp3",
          filesize: "0.5 MB",
        },
      ],
    };
  },
};