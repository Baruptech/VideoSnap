// src/lib/platforms/providers/index.ts

import { facebookProvider } from "./facebook";
import { tiktokProvider } from "./tiktok";
import { instagramProvider } from "./instagram";
import { youtubeProvider } from "./youtube";
import { xProvider } from "./x";
import { threadsProvider } from "./threads";
import { snapchatProvider } from "./snapchat";
import { VideoProvider } from "../types";

export const providers: VideoProvider[] = [
  facebookProvider,
  tiktokProvider,
  instagramProvider,
  xProvider,
  threadsProvider,
  youtubeProvider,
  snapchatProvider,
];
