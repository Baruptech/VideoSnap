import { VideoProvider } from "../types";
import { VideoInfo } from "@/types/download";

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
    // Mock response – replace later with real integration
    return {
      platform: "facebook",
      title: "Sample Facebook Video",
      thumbnail: "https://picsum.photos/seed/facebook/640/360",
      author: "Facebook User",
      formats: [
        {
          id: "fb_720",
          label: "MP4 - 720p",
          quality: "720p",
          mimeType: "video/mp4",
          downloadUrl: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
          filesize: "2.4 MB",
        },
        {
          id: "fb_480",
          label: "MP4 - 480p",
          quality: "480p",
          mimeType: "video/mp4",
          downloadUrl: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
          filesize: "1.1 MB",
        },
      ],
    };
  },
};