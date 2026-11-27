
"use client";

import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#2B0A68]/10 bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/85 shadow-sm">
      <div className="mx-auto flex h-16 max-w-lg items-center justify-between px-4">
        {/* Logo + Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl overflow-hidden bg-white shadow-sm ring-1 ring-[#2B0A68]/10 transition-transform group-hover:scale-105">
            <Image
              src="/images/logo.png"
              alt="VideoSnap"
              width={40}
              height={40}
              className="object-contain"
              priority
            />
          </div>

          <div className="flex flex-col leading-tight">
            <span className="text-xl font-extrabold tracking-tight text-[#2B0A68]">
              Video<span className="text-[#FF6500]">Snap</span>
            </span>
            <span className="text-[10px] font-medium tracking-wider text-gray-500">
              VIDEO DOWNLOADER
            </span>
          </div>
        </Link>

        {/* Brand Accent */}
        <div className="flex items-center">
          <div className="flex items-center gap-1.5 rounded-full border border-[#FF6500]/15 bg-[#FF6500]/5 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#FF6500]" />
            <span className="text-xs font-semibold text-[#2B0A68]">
              Free
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
