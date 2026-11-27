/**
 * Basic SSRF protection & URL validation
 * Blocks private/internal IPs, localhost, non-http(s), etc.
 */

const BLOCKED_HOSTNAMES = new Set([
  "localhost",
  "127.0.0.1",
  "0.0.0.0",
  "::1",
  "metadata.google.internal",
  "metadata",
]);

const PRIVATE_IP_RANGES = [
  /^10\./, // 10.0.0.0/8
  /^127\./, // loopback
  /^169\.254\./, // link-local
  /^172\.(1[6-9]|2[0-9]|3[0-1])\./, // 172.16.0.0/12
  /^192\.168\./, // 192.168.0.0/16
  /^100\.(6[4-9]|[7-9][0-9]|1[0-2][0-7])\./, // carrier-grade NAT
];

export function isPrivateOrLocalHostname(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, ""); // remove IPv6 brackets

  if (BLOCKED_HOSTNAMES.has(host)) return true;

  // Check if it looks like an IP
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
    return PRIVATE_IP_RANGES.some((range) => range.test(host));
  }

  // Block obvious internal hostnames
  if (
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host.endsWith(".localhost")
  ) {
    return true;
  }

  return false;
}

export function isAllowedProtocol(protocol: string): boolean {
  return protocol === "http:" || protocol === "https:";
}

/**
 * Validates a URL for safe outbound requests.
 * Returns null if valid, or an error message if invalid.
 */
export function validateUrlForFetching(rawUrl: string): string | null {
  let url: URL;

  try {
    url = new URL(rawUrl);
  } catch {
    return "Invalid URL format";
  }

  if (!isAllowedProtocol(url.protocol)) {
    return "Only HTTP and HTTPS URLs are allowed";
  }

  if (!url.hostname) {
    return "URL must have a valid hostname";
  }

  if (isPrivateOrLocalHostname(url.hostname)) {
    return "Access to internal or private addresses is not allowed";
  }

  // Block URLs with credentials
  if (url.username || url.password) {
    return "URLs containing credentials are not allowed";
  }

  // Optional: very long URLs can be suspicious
  if (rawUrl.length > 2048) {
    return "URL is too long";
  }

  return null; // valid
}