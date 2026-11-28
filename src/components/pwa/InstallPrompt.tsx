
"use client";

import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
}

export function InstallPrompt() {
  const [installEvent, setInstallEvent] =
    useState<BeforeInstallPromptEvent | null>(null);

  const [installed, setInstalled] = useState(false);
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;

    if (isStandalone) {
      setInstalled(true);
      return;
    }

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault();

      setInstallEvent(event as BeforeInstallPromptEvent);
    };

    const handleInstalled = () => {
      setInstalled(true);
      setInstallEvent(null);
    };

    window.addEventListener(
      "beforeinstallprompt",
      handleBeforeInstall
    );

    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstall
      );

      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!installEvent || installing) return;

    setInstalling(true);

    try {
      await installEvent.prompt();

      const choice = await installEvent.userChoice;

      if (choice.outcome === "accepted") {
        setInstallEvent(null);
      }
    } catch (error) {
      console.error("VideoSnap installation error:", error);
    } finally {
      setInstalling(false);
    }
  };

  if (installed || !installEvent) {
    return null;
  }

  return (
    <div className="fixed bottom-24 left-4 right-4 z-50 mx-auto max-w-md">
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#2B0A68]/10 bg-white p-4 shadow-2xl">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src="/icons/icon-192.png"
            alt="VideoSnap"
            className="h-12 w-12 rounded-xl object-contain"
          />

          <div className="min-w-0">
            <p className="font-bold text-[#2B0A68]">
              Install VideoSnap
            </p>

            <p className="text-xs text-gray-500">
              Get quick access from your home screen.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleInstall}
          disabled={installing}
          className="shrink-0 rounded-xl bg-[#FF6500] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e85c00] disabled:opacity-60"
        >
          {installing ? "Installing..." : "Install"}
        </button>
      </div>
    </div>
  );
}
