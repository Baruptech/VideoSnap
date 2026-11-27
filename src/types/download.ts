export type DownloadStatus =
  | "idle"
  | "validating"
  | "detecting"
  | "processing"
  | "success"
  | "error"
  | "no-download";

export interface DownloadFormat {
  id: string;
  label: string;
  quality?: string;
  mimeType?: string;
  downloadUrl: string;
  filesize?: string;
}

export interface VideoInfo {
  platform: string;
  title?: string;
  thumbnail?: string;
  duration?: string;
  author?: string;
  formats: DownloadFormat[];
}

export interface DownloadHistoryItem {
  id: string;
  url: string;
  platform: string;
  title?: string;
  thumbnail?: string;
  downloadedAt: string;
}