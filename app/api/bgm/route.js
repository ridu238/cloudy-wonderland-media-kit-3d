import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const MIME = {
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
  ".m4a": "audio/mp4",
  ".aac": "audio/aac",
  ".flac": "audio/flac",
};

export async function GET() {
  const dir = path.join(process.cwd(), "musicbackground");
  if (!fs.existsSync(dir)) {
    return NextResponse.json({ error: "Folder musicbackground tidak dijumpai" }, { status: 404 });
  }

  const files = fs
    .readdirSync(dir)
    .filter((f) => MIME[path.extname(f).toLowerCase()])
    .sort();

  if (files.length === 0) {
    return NextResponse.json({ error: "Tiada fail audio dalam musicbackground" }, { status: 404 });
  }

  const target = path.join(dir, files[0]);
  const ext = path.extname(target).toLowerCase();
  const buffer = fs.readFileSync(target);

  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type": MIME[ext] || "audio/mpeg",
      "Content-Length": String(buffer.byteLength),
      "Accept-Ranges": "bytes",
      "Cache-Control": "no-store",
    },
  });
}
