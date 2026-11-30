import { NextRequest, NextResponse } from "next/server";
import { getProviderForUrl } from "@/lib/platforms/registry";
import { validateDownloadRequest } from "@/lib/security/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 1. Validate + security checks
    const validation = validateDownloadRequest(body);

    if (!validation.success) {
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

    return NextResponse.json({
      success: true,
      data: videoInfo,
      message: "Video information retrieved successfully",
    });
  } catch (error: any) {
  console.error("Download API error:", error);

  // Show the real provider error message when available
  const message =
    error?.message || "Failed to process the video. Please try again later.";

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
