"use client";

import { useState, useEffect, useCallback } from "react";
import { DownloadHistoryItem } from "@/types/download";

const STORAGE_KEY = "videosnap_download_history";
const MAX_HISTORY = 20;

export function useDownloadHistory() {
  const [history, setHistory] = useState<DownloadHistoryItem[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch {
      // ignore
    }
  }, []);

  const addToHistory = useCallback((item: Omit<DownloadHistoryItem, "id" | "downloadedAt">) => {
    setHistory((prev) => {
      const newItem: DownloadHistoryItem = {
        ...item,
        id: crypto.randomUUID(),
        downloadedAt: new Date().toISOString(),
      };

      const updated = [newItem, ...prev].slice(0, MAX_HISTORY);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearHistory = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setHistory([]);
  }, []);

  const removeItem = useCallback((id: string) => {
    setHistory((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return { history, addToHistory, clearHistory, removeItem };
}