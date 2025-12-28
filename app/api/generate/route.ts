import { NextResponse } from "next/server";
import { generateDailyVideos } from "@/lib/generator";

export async function POST() {
  try {
    const videos = await generateDailyVideos();
    return NextResponse.json({ videos });
  } catch (error) {
    console.error("Error generating videos:", error);
    return NextResponse.json(
      { error: "Failed to generate videos" },
      { status: 500 }
    );
  }
}
