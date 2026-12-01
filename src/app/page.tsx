import { DownloaderForm } from "@/components/downloader/DownloaderForm";

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative">
        <div className="mx-auto max-w-lg px-4 pt-8 pb-10 sm:pt-12">
          {/* Headline */}
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#2B0A68] mb-3">
              Download videos
              <br />
              <span className="text-[#FF6500]">in one click</span>
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Paste a link from Facebook, TikTok, Instagram, X, YouTube, Spotify, Audiomack and more.
            </p>
          </div>

          {/* Downloader */}
          <DownloaderForm />

          {/* Supported platforms */}
          <div className="mt-12">
            <p className="text-sm font-medium text-muted-foreground mb-3 text-center">
              Supported platforms
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {[
                "Facebook",
                "TikTok",
                "Instagram",
                "X",
                "Threads",
                "YouTube",
                "Snapchat",
                "Spotify",
                "Audiomack",
              ].map((platform) => (
                <span
                  key={platform}
                  className="px-3.5 py-1.5 rounded-full bg-[#2B0A68]/5 text-[#2B0A68] text-sm font-medium border border-[#2B0A68]/10"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
