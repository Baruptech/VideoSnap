"use client";

import { useDownloadHistory } from "@/hooks/useDownloadHistory";

export function DownloadHistory() {
  const { history, clearHistory, removeItem } = useDownloadHistory();

  if (history.length === 0) {
    return (
      <div className="mt-10 text-center text-sm text-muted-foreground">
        No download history yet
      </div>
    );
  }

  return (
    <div className="mt-10">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-secondary">Recent downloads</h3>
        <button
          onClick={clearHistory}
          className="text-xs text-muted-foreground hover:text-primary transition-colors"
        >
          Clear all
        </button>
      </div>

      <div className="space-y-2">
        {history.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 p-3 rounded-xl border border-border bg-white"
          >
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-secondary truncate">
                {item.title || "Untitled"}
              </p>
              <p className="text-xs text-muted-foreground">
                {item.platform} • {new Date(item.downloadedAt).toLocaleDateString()}
              </p>
            </div>

            <button
              onClick={() => removeItem(item.id)}
              className="text-muted-foreground hover:text-red-500 transition-colors p-1"
              aria-label="Remove"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18" />
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}