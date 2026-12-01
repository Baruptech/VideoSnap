export function detectPlatform(url: URL): string | null {
  const host = url.hostname.toLowerCase().replace(/^www\./, "");

  if (host.includes("facebook.com") || host.includes("fb.watch") || host.includes("fb.com")) {
    return "facebook";
  }
  if (host.includes("tiktok.com") || host.includes("vm.tiktok.com") || host.includes("vt.tiktok.com")) {
    return "tiktok";
  }
  if (host.includes("instagram.com")) {
    return "instagram";
  }
  if (host.includes("youtube.com") || host.includes("youtu.be")) {
    return "youtube";
  }
  if (host.includes("twitter.com") || host.includes("x.com")) {
    return "x";
  }
  if (host.includes("threads.net")) {
    return "threads";
  }
  if (host.includes("snapchat.com")) {
    return "snapchat";
  }
  if (host.includes("spotify.com") || host.includes("open.spotify.com")) {
    return "spotify";
  }
  if (host.includes("audiomack.com")) {
    return "audiomack";
  }

  return null;
}
