import { NextRequest, NextResponse } from "next/server";
import { getProviderForUrl } from "@/lib/platforms/registry";
import { validateDownloadRequest } from "@/lib/security/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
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

    try {
      const videoInfo = await provider.getVideoInfo(parsedUrl);

      return NextResponse.json({
        success: true,
        data: videoInfo,
        message: "Video information retrieved successfully",
      });
    } catch (error) {
      const rawMessage =
        error instanceof Error && error.message
          ? error.message
          : "Failed to process the video. Please try again later.";

      const message = /bad URL|invalid URL/i.test(rawMessage)
        ? "That link could not be read. Copy the video link again from Facebook and paste only the https address."
        : rawMessage;

      const unavailable =
        /private|restricted|photo|story|stories|not a video|deleted|logged in|could not/i.test(
          message
        );

      return NextResponse.json(
        {
          success: false,
          data: null,
          error: {
            code: unavailable ? "DOWNLOAD_UNAVAILABLE" : "PROVIDER_UNAVAILABLE",
            message,
          },
        },
        { status: unavailable ? 422 : 502 }
      );
    }
  } catch (error) {
    console.error("Download API error:", error);

    return NextResponse.json(
      {
        success: false,
        data: null,
        error: {
          code: "PROCESSING_FAILED",
          message: "Failed to process the video. Please try again later.",
        },
      },
      { status: 500 }
    );
  }
}
