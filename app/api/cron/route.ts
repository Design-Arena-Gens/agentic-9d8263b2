import { NextResponse } from "next/server";
import { generateDailyVideos } from "@/lib/generator";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// This endpoint can be triggered by Vercel Cron or external services
export async function GET(request: Request) {
  try {
    // Verify the request is from a cron job (optional security)
    const authHeader = request.headers.get("authorization");
    if (
      process.env.CRON_SECRET &&
      authHeader !== `Bearer ${process.env.CRON_SECRET}`
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const videos = await generateDailyVideos();
    return NextResponse.json({
      success: true,
      count: videos.length,
      message: "Daily videos generated successfully",
    });
  } catch (error) {
    console.error("Error in cron job:", error);
    return NextResponse.json(
      { error: "Failed to generate videos" },
      { status: 500 }
    );
  }
}
