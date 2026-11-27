"use client";

import Image from "next/image";
import { VideoInfo } from "@/types/download";

interface Props {
  video: VideoInfo;
}

export function VideoPreview({ video }: Props) {
  return (
    <div className="mt-6 rounded-2xl border border-border bg-white overflow-hidden shadow-sm">
      {video.thumbnail && (
        <div className="relative aspect-video bg-muted">
          <Image
            src={video.thumbnail}
            alt={video.title || "Video thumbnail"}
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      )}

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-primary uppercase tracking-wide mb-1">
              {video.platform}
            </p>
            <h3 className="font-semibold text-secondary text-base leading-snug line-clamp-2">
              {video.title || "Untitled video"}
            </h3>
            {video.author && (
              <p className="text-sm text-muted-foreground mt-1">
                {video.author}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}