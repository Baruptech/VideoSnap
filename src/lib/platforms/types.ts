import { VideoInfo } from "@/types/download";

export interface VideoProvider {
  platform: string;
  name: string;
  canHandle(url: URL): boolean;
  getVideoInfo(url: URL): Promise<VideoInfo>;
}