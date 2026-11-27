import { providers } from "./providers";
import { VideoProvider } from "./types";
import { detectPlatform } from "./detector";

export function getProviderForUrl(url: URL): VideoProvider | null {
  // First try exact canHandle
  const provider = providers.find((p) => p.canHandle(url));
  if (provider) return provider;

  // Fallback using detector
  const platform = detectPlatform(url);
  if (!platform) return null;

  return providers.find((p) => p.platform === platform) || null;
}

export function getSupportedPlatforms() {
  return providers.map((p) => ({
    id: p.platform,
    name: p.name,
  }));
}