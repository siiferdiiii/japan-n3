import { NextRequest, NextResponse } from "next/server";
import {
  buildTranslatedSegments,
  type RawCaptionLine,
} from "@/lib/transcript-translate";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      videoId?: string;
      lines?: RawCaptionLine[];
    };
    const videoId = body.videoId?.trim() || "manual";
    const lines = Array.isArray(body.lines) ? body.lines.slice(0, 65) : [];

    if (lines.length === 0) {
      return NextResponse.json(
        { error: "Belum ada baris teks Jepang yang dimasukkan." },
        { status: 400 }
      );
    }

    const segments = await buildTranslatedSegments(videoId, lines, "m-");
    return NextResponse.json({ segments });
  } catch {
    return NextResponse.json(
      { error: "Gagal memproses subtitle manual." },
      { status: 500 }
    );
  }
}
