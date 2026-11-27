import { validateUrlForFetching } from "./url-security";

export function validateDownloadRequest(body: unknown): {
  success: true;
  url: string;
} | {
  success: false;
  code: string;
  message: string;
} {
  if (!body || typeof body !== "object") {
    return {
      success: false,
      code: "INVALID_REQUEST",
      message: "Invalid request body",
    };
  }

  const { url } = body as { url?: unknown };

  if (!url || typeof url !== "string") {
    return {
      success: false,
      code: "INVALID_URL",
      message: "URL is required",
    };
  }

  const trimmed = url.trim();

  if (!trimmed) {
    return {
      success: false,
      code: "INVALID_URL",
      message: "URL cannot be empty",
    };
  }

  const securityError = validateUrlForFetching(trimmed);
  if (securityError) {
    return {
      success: false,
      code: "INVALID_URL",
      message: securityError,
    };
  }

  return {
    success: true,
    url: trimmed,
  };
}