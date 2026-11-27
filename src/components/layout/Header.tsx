"use client";

import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-14 max-w-lg items-center justify-between px-4">
        {/* Logo + Brand */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <Image
            src="/images/logo.png"
            alt="VideoSnap"
            width={32}
            height={32}
            className="rounded-lg"
            priority
          />
          <span className="text-lg font-bold tracking-tight text-secondary">
            Video<span className="text-primary">Snap</span>
          </span>
        </Link>

        {/* Optional right side action (can be used later for history or settings) */}
        <div className="flex items-center">
          {/* Placeholder for future icon buttons */}
        </div>
      </div>
    </header>
  );
}