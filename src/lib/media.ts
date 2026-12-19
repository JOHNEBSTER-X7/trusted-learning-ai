import { createHash } from "node:crypto";

export const MAX_MEDIA_BYTES = 20 * 1024 * 1024;

export const ALLOWED_MEDIA_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "audio/mpeg",
  "audio/mp4",
  "audio/wav",
  "audio/x-wav",
  "audio/webm",
  "video/mp4",
  "video/webm",
  "video/quicktime"
]);

export type MediaKind = "image" | "audio" | "video";

export function getMediaKind(mimeType: string): MediaKind | null {
  if (mimeType.startsWith("image/")) return "image";
  if (mimeType.startsWith("audio/")) return "audio";
  if (mimeType.startsWith("video/")) return "video";
  return null;
}

export function sha256(buffer: Buffer): string {
  return createHash("sha256").update(buffer).digest("hex");
}

/**
 * Lightweight signature checks for common formats. MIME values supplied by a
 * browser are untrusted, so reject obvious mismatches before any future worker.
 */
export function hasExpectedSignature(mimeType: string, b: Buffer): boolean {
  if (mimeType === "image/png") return b.length >= 8 && b.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
  if (mimeType === "image/jpeg") return b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
  if (mimeType === "image/webp") return b.length >= 12 && b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP";
  if (mimeType === "video/mp4" || mimeType === "audio/mp4" || mimeType === "video/quicktime") return b.length >= 12 && b.toString("ascii", 4, 8) === "ftyp";
  if (mimeType === "audio/wav" || mimeType === "audio/x-wav") return b.length >= 12 && b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WAVE";
  if (mimeType === "audio/mpeg") return b.length >= 3 && (b.toString("ascii", 0, 3) === "ID3" || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0));
  // WebM uses the EBML document signature.
  if (mimeType === "audio/webm" || mimeType === "video/webm") return b.length >= 4 && b.subarray(0, 4).equals(Buffer.from([0x1a,0x45,0xdf,0xa3]));
  return false;
}
