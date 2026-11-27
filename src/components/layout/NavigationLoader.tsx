

"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export function NavigationLoader() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const previousPath = useRef(pathname);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement;
      const link = target.closest("a");

      if (!link) return;

      if (
        link.target === "_blank" ||
        link.hasAttribute("download")
      ) {
        return;
      }

      const href = link.getAttribute("href");

      if (!href || href.startsWith("#")) return;

      try {
        const destination = new URL(href, window.location.href);

        if (destination.origin !== window.location.origin) return;

        const destinationPath =
          destination.pathname + destination.search;

        const currentPath =
          window.location.pathname + window.location.search;

        if (destinationPath === currentPath) return;

        setLoading(true);
      } catch {
        return;
      }
    };

    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
    };
  }, []);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      setLoading(false);
    }
  }, [pathname]);

  useEffect(() => {
    const handlePopState = () => {
      setLoading(true);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  return (
    <>
      {loading && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-white"
          role="status"
          aria-live="polite"
        >
          <div className="flex flex-col items-center text-center px-6">
            {/* Logo Loader */}
            <div className="relative flex h-24 w-24 items-center justify-center mb-6">
              <div className="absolute inset-0 rounded-full border-[4px] border-[#2B0A68]/10 border-t-[#FF6500] animate-spin" />

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-lg">
                <Image
                  src="/images/logo.png"
                  alt="VideoSnap"
                  width={56}
                  height={56}
                  priority
                  className="object-contain"
                />
              </div>
            </div>

            {/* Brand */}
            <h2 className="text-2xl font-extrabold tracking-tight text-[#2B0A68]">
              Video<span className="text-[#FF6500]">Snap</span>
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Preparing your experience...
            </p>

            {/* Animated Dots */}
            <div className="mt-5 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF6500] animate-bounce [animation-delay:0ms]" />

              <span className="h-2.5 w-2.5 rounded-full bg-[#2B0A68] animate-bounce [animation-delay:150ms]" />

              <span className="h-2.5 w-2.5 rounded-full bg-[#FF6500] animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
