import { NextResponse } from "next/server";
import { ALLOWED_MEDIA_TYPES, getMediaKind, hasExpectedSignature, MAX_MEDIA_BYTES, sha256 } from "@/lib/media";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Expected multipart form data with a media file." }, { status: 400 });
  }

  const candidate = form.get("file");
  if (!(candidate instanceof File)) {
    return NextResponse.json({ error: "A file field is required." }, { status: 400 });
  }

  const mimeType = candidate.type.toLowerCase();
  if (!ALLOWED_MEDIA_TYPES.has(mimeType) || !getMediaKind(mimeType)) {
    return NextResponse.json({ error: "This media format is not currently supported." }, { status: 415 });
  }

  if (candidate.size === 0 || candidate.size > MAX_MEDIA_BYTES) {
    return NextResponse.json({ error: "File must be between 1 byte and 20 MB." }, { status: 413 });
  }

  const bytes = Buffer.from(await candidate.arrayBuffer());
  if (!hasExpectedSignature(mimeType, bytes)) {
    return NextResponse.json({ error: "The file contents do not match the declared media format." }, { status: 415 });
  }

  // No upload is persisted. Hash and metadata are returned; bytes are discarded
  // after this request. Production storage requires a retention and security design.
  return NextResponse.json({
    status: "validated-not-stored",
    media: {
      kind: getMediaKind(mimeType),
      mimeType,
      sizeBytes: bytes.byteLength,
      sha256: sha256(bytes)
    },
    nextStep: "An approved isolated media-processing worker is not connected yet."
  }, {
    status: 202,
    headers: { "Cache-Control": "no-store" }
  });
}

export async function GET() {
  return NextResponse.json({
    acceptedTypes: [...ALLOWED_MEDIA_TYPES],
    maxBytes: MAX_MEDIA_BYTES,
    storageEnabled: false,
    processingEnabled: false
  }, { headers: { "Cache-Control": "no-store" } });
}
