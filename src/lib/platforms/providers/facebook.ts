import { VideoProvider } from "../types";
import { VideoInfo, DownloadFormat } from "@/types/download";
import { validateUrlForFetching } from "@/lib/security/url-security";

const DESKTOP_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

const MOBILE_UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1";

interface FoundMedia {
  title?: string;
  thumbnail?: string;
  author?: string;
  hd: string[];
  sd: string[];
}

function isFacebookPage(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^www\./, "");
  return (
    host === "facebook.com" ||
    host.endsWith(".facebook.com") ||
    host === "fb.com" ||
    host.endsWith(".fb.com") ||
    host === "fb.me" ||
    host === "fb.watch" ||
    host.endsWith(".fb.watch")
  );
}

function decodeFacebookValue(value: string): string {
  const decoded = value
    .replace(/\\u0026/gi, "&")
    .replace(/\\u0025/gi, "%")
    .replace(/\\u002f/gi, "/")
    .replace(/\\u003d/gi, "=")
    .replace(/\\u003f/gi, "?")
    .replace(/\\\//g, "/")
    .replace(/\\"/g, '"')
    .replace(/&/g, "&")
    .replace(/"/g, '"');

  try {
    return decodeURIComponent(decoded);
  } catch {
    return decoded;
  }
}

function cleanFacebookUrl(input: URL): URL {
  const withoutHash = input.toString().replace(/#.*$/, "");

  let url: URL;
  try {
    url = new URL(withoutHash);
  } catch {
    return input;
  }

  url.hostname = url.hostname.toLowerCase();

  if (
    url.hostname === "m.facebook.com" ||
    url.hostname === "mbasic.facebook.com" ||
    url.hostname === "web.facebook.com"
  ) {
    url.hostname = "www.facebook.com";
  }

  for (const key of ["fbclid", "mibextid", "rdid", "share_url", "_rdr", "ref", "refsrc"]) {
    url.searchParams.delete(key);
  }

  return url;
}

function pushUnique(list: string[], value: string | undefined): void {
  if (!value) return;
  const cleaned = decodeFacebookValue(value).trim();
  if (!cleaned.startsWith("http")) return;
  if (cleaned.includes(".m3u8") || cleaned.includes(".mpd")) return;
  if (validateUrlForFetching(cleaned)) return;
  if (!list.includes(cleaned)) list.push(cleaned);
}

function collectMatches(html: string, pattern: RegExp, into: string[]): void {
  for (const match of html.matchAll(pattern)) {
    pushUnique(into, match[1]);
  }
}

function metaContent(html: string, key: string): string | undefined {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const patterns = [
    new RegExp(`<meta[^>]+property=["']${escaped}["'][^>]+content=["']([^"']+)["']`, "i"),
    new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+property=["']${escaped}["']`, "i"),
    new RegExp(`<meta[^>]+name=["']${escaped}["'][^>]+content=["']([^"']+)["']`, "i"),
  ];

  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match?.[1]) return decodeFacebookValue(match[1]);
  }

  return undefined;
}

function extractMedia(html: string): FoundMedia {
  const hd: string[] = [];
  const sd: string[] = [];

  collectMatches(html, /"browser_native_hd_url"\s*:\s*"([^"]+)"/g, hd);
  collectMatches(html, /"playable_url_quality_hd"\s*:\s*"([^"]+)"/g, hd);
  collectMatches(html, /"hd_src"\s*:\s*"([^"]+)"/g, hd);
  collectMatches(html, /hd_src=([^&"\\]+)/g, hd);

  collectMatches(html, /"browser_native_sd_url"\s*:\s*"([^"]+)"/g, sd);
  collectMatches(html, /"playable_url"\s*:\s*"([^"]+)"/g, sd);
  collectMatches(html, /"sd_src"\s*:\s*"([^"]+)"/g, sd);
  collectMatches(html, /sd_src=([^&"\\]+)/g, sd);

  const ogVideo = metaContent(html, "og:video:url") || metaContent(html, "og:video");
  if (ogVideo && !ogVideo.includes(".m3u8")) {
    pushUnique(sd, ogVideo);
  }

  return {
    title: metaContent(html, "og:title") || metaContent(html, "twitter:title"),
    thumbnail: metaContent(html, "og:image") || metaContent(html, "twitter:image"),
    author: metaContent(html, "og:description"),
    hd,
    sd,
  };
}

function mergeMedia(current: FoundMedia, next: FoundMedia): FoundMedia {
  for (const url of next.hd) pushUnique(current.hd, url);
  for (const url of next.sd) pushUnique(current.sd, url);
  return {
    title: current.title || next.title,
    thumbnail: current.thumbnail || next.thumbnail,
    author: current.author || next.author,
    hd: current.hd,
    sd: current.sd.filter((url) => !current.hd.includes(url)),
  };
}

async function readFacebookPage(target: string, userAgent: string): Promise<FoundMedia | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    let current = target.split("#")[0];

    for (let hop = 0; hop < 5; hop += 1) {
      const response = await fetch(current, {
        headers: {
          "User-Agent": userAgent,
          Accept: "text/html,application/xhtml+xml",
          "Accept-Language": "en-US,en;q=0.9",
          "Cache-Control": "no-cache",
        },
        redirect: "manual",
        signal: controller.signal,
      });

      const location = response.headers.get("location");
      if (location && response.status >= 300 && response.status < 400) {
        const next = new URL(location.split("#")[0], current).toString();
        if (!isFacebookPage(new URL(next).hostname)) return null;
        current = next;
        continue;
      }

      if (!response.ok) return null;

      const html = await response.text();
      if (!html || html.length < 500) return null;
      return extractMedia(html);
    }

    return null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

async function fromPublicPage(url: URL): Promise<VideoInfo | null> {
  const cleaned = cleanFacebookUrl(url);
  const plugin = new URL("https://www.facebook.com/plugins/video.php");
  plugin.searchParams.set("href", cleaned.toString());
  plugin.searchParams.set("show_text", "false");
  plugin.searchParams.set("width", "720");

  const mobile = new URL(cleaned.toString());
  mobile.hostname = "m.facebook.com";

  const pages = [
    plugin.toString(),
    cleaned.toString(),
    mobile.toString(),
  ];

  let found: FoundMedia = { hd: [], sd: [] };

  for (const page of pages) {
    const desktop = await readFacebookPage(page, DESKTOP_UA);
    if (desktop) found = mergeMedia(found, desktop);
    if (found.hd.length > 0) break;

    const mobileHtml = await readFacebookPage(page, MOBILE_UA);
    if (mobileHtml) found = mergeMedia(found, mobileHtml);
    if (found.hd.length > 0 || found.sd.length > 0) break;
  }

  const formats = toFormats(found);
  if (formats.length === 0) return null;

  return {
    platform: "facebook",
    title: cleanTitle(found.title),
    thumbnail: found.thumbnail,
    formats,
  };
}

function cleanTitle(title: string | undefined): string {
  const value = (title || "").replace(/\s+/g, " ").trim();
  if (!value || value.toLowerCase() === "facebook") return "Facebook Video";
  return value.slice(0, 180);
}

function toFormats(found: FoundMedia): DownloadFormat[] {
  const formats: DownloadFormat[] = [];

  found.hd.forEach((downloadUrl, index) => {
    formats.push({
      id: `fb_hd_${index + 1}`,
      label: index === 0 ? "MP4 - HD" : `MP4 - HD ${index + 1}`,
      quality: "HD",
      mimeType: "video/mp4",
      downloadUrl,
    });
  });

  found.sd.forEach((downloadUrl, index) => {
    formats.push({
      id: `fb_sd_${index + 1}`,
      label: index === 0 ? "MP4 - SD" : `MP4 - SD ${index + 1}`,
      quality: "SD",
      mimeType: "video/mp4",
      downloadUrl,
    });
  });

  return formats.slice(0, 4);
}

async function fromFreeApi(url: URL): Promise<VideoInfo | null> {
  const apiUrl = `https://freeapi.pro/api/alldl?url=${encodeURIComponent(url.toString())}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(apiUrl, {
      headers: {
        "User-Agent": DESKTOP_UA,
        Accept: "application/json",
      },
      signal: controller.signal,
    });

    if (!response.ok) return null;

    const json = (await response.json()) as {
      success?: boolean;
      mediaInfo?: {
        videoUrl?: string;
        title?: string;
        thumbnail?: string;
        coverImage?: string;
        author?: string;
      };
    };

    const videoUrl = json.mediaInfo?.videoUrl?.split("#")[0]?.trim();
    if (!json.success || !videoUrl || !videoUrl.startsWith("https://")) {
      return null;
    }

    try {
      if (validateUrlForFetching(videoUrl)) return null;
    } catch {
      return null;
    }

    return {
      platform: "facebook",
      title: cleanTitle(json.mediaInfo?.title),
      thumbnail: json.mediaInfo?.thumbnail || json.mediaInfo?.coverImage,
      author: json.mediaInfo?.author || undefined,
      formats: [
        {
          id: "fb_hd",
          label: "MP4 - High Quality",
          quality: "HD",
          mimeType: "video/mp4",
          downloadUrl: videoUrl,
        },
      ],
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

function explainFailure(url: URL): string {
  const path = url.pathname.toLowerCase();

  if (path.includes("/stories/") || path.includes("/story.php")) {
    return "Facebook Stories are usually private, so VideoSnap cannot download this link.";
  }

  if (path.includes("/share/p/") || path.includes("/photos/")) {
    return "This Facebook link looks like a photo post, not a video. Paste the video or Reel link.";
  }

  return "Could not get this Facebook video. It may be private, deleted, or only visible when logged in. Open the video, copy the Reel or Watch link, and try again.";
}

export const facebookProvider: VideoProvider = {
  platform: "facebook",
  name: "Facebook",

  canHandle(url: URL) {
    return isFacebookPage(url.hostname);
  },

  async getVideoInfo(url: URL): Promise<VideoInfo> {
    if (!isFacebookPage(url.hostname)) {
      throw new Error("This is not a Facebook video link.");
    }

    const shareLink = url.pathname.toLowerCase().includes("/share/");

    // Share links redirect through a fragment Node cannot parse.
    // Ask the fallback service before touching that redirect.
    if (shareLink) {
      try {
        const fallback = await fromFreeApi(url);
        if (fallback) return fallback;
      } catch (error) {
        console.error("Facebook share lookup failed:", error);
      }
    }

    try {
      const direct = await fromPublicPage(url);
      if (direct) return direct;
    } catch (error) {
      console.error("Facebook page lookup failed:", error);
    }

    if (!shareLink) {
      try {
        const fallback = await fromFreeApi(url);
        if (fallback) return fallback;
      } catch (error) {
        console.error("Facebook fallback lookup failed:", error);
      }
    }

    throw new Error(explainFailure(url));
  },
};
