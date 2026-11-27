import { facebookProvider } from "./facebook";
import { tiktokProvider } from "./tiktok";
import { instagramProvider } from "./instagram";
import { youtubeProvider } from "./youtube";
import { VideoProvider } from "../types";

export const providers: VideoProvider[] = [
  facebookProvider,
  tiktokProvider,
  instagramProvider,
  youtubeProvider,
];