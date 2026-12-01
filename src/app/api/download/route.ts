import { NextRequest, NextResponse } from "next/server";
import { getProviderForUrl } from "@/lib/platforms/registry";
import { validateDownloadRequest } from "@/lib/security/validation";
import { sendDiscordNotification } from "@/lib/services/notify";

export async function POST(request: NextRequest) {
  let submittedUrl = "unknown";

  try {
    const body = await request.json();
    submittedUrl = typeof body?.url === "string" ? body.url : "unknown";

    // 1. Validate + security checks
    const validation = validateDownloadRequest(body);

    if (!validation.success) {
      await sendDiscordNotification({
        title: "❌ Invalid Request",
        color: 0xef4444, // red
        fields: [
          { name: "Error", value: validation.message, inline: false },
          { name: "URL", value: submittedUrl, inline: false },
        ],
      });

      return NextResponse.json(
        {
          success: false,
          data: null,
          error: {
            code: validation.code,
            message: validation.message,
          },
        },
        { status: 400 }
      );
    }

    const { url } = validation;
    const parsedUrl = new URL(url);

    // 2. Find provider
    const provider = getProviderForUrl(parsedUrl);

    if (!provider) {
      await sendDiscordNotification({
        title: "🚫 Unsupported Platform",
        color: 0xf59e0b, // amber
        fields: [
          { name: "URL", value: url, inline: false },
        ],
      });

      return NextResponse.json(
        {
          success: false,
          data: null,
          error: {
            code: "UNSUPPORTED_PLATFORM",
            message: "This platform is not currently supported",
          },
        },
        { status: 400 }
      );
    }

    // 3. Get video info from provider
    const videoInfo = await provider.getVideoInfo(parsedUrl);

    // Success notification
    await sendDiscordNotification({
      title: "✅ New Download",
      color: 0x22c55e, // green
      fields: [
        { name: "Platform", value: videoInfo.platform.toUpperCase(), inline: true },
        { name: "Title", value: videoInfo.title || "Untitled", inline: false },
        { name: "Author", value: videoInfo.author || "—", inline: true },
        { name: "Formats", value: String(videoInfo.formats?.length || 0), inline: true },
        { name: "URL", value: url, inline: false },
      ],
    });

    return NextResponse.json({
      success: true,
      data: videoInfo,
      message: "Video information retrieved successfully",
    });
  } catch (error: any) {
    console.error("Download API error:", error);

    const message =
      error?.message || "Failed to process the video. Please try again later.";

    // Error notification
    await sendDiscordNotification({
      title: "🔥 Processing Failed",
      color: 0xef4444, // red
      fields: [
        { name: "Error", value: message, inline: false },
        { name: "URL", value: submittedUrl, inline: false },
      ],
    });

    return NextResponse.json(
      {
        success: false,
        data: null,
        error: {
          code: "PROCESSING_FAILED",
          message,
        },
      },
      { status: 422 }
    );
  }
}
