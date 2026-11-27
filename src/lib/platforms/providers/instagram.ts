import { VideoProvider } from "../types";
import { VideoInfo } from "@/types/download";

export const instagramProvider: VideoProvider = {
  platform: "instagram",
  name: "Instagram",

  canHandle(url: URL) {
    return url.hostname.toLowerCase().includes("instagram.com");
  },

  async getVideoInfo(url: URL): Promise<VideoInfo> {
    return {
      platform: "instagram",
      title: "Sample Instagram Reel",
      thumbnail: "https://picsum.photos/seed/instagram/640/360",
      author: "@instagram_user",
      formats: [
        {
          id: "ig_hd",
          label: "MP4 - High Quality",
          quality: "HD",
          mimeType: "video/mp4",
          downloadUrl: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
          filesize: "4.2 MB",
        },
      ],
    };
  },
};