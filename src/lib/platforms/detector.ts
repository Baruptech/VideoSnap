export function detectPlatform(url: URL): string | null {
  const host = url.hostname.toLowerCase().replace(/^www\./, "");

  if (host.includes("facebook.com") || host.includes("fb.watch") || host.includes("fb.com")) {
    return "facebook";
  }
  if (host.includes("tiktok.com") || host.includes("vm.tiktok.com")) {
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

  return null;
}