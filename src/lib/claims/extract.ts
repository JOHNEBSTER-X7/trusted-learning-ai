export interface CandidateClaim {
  text: string;
  startSeconds?: number;
  endSeconds?: number;
  sourceType: "transcript" | "ocr" | "image-description" | "video-description";
}

/**
 * Extraction placeholder. Claim extraction must be implemented and evaluated
 * against labelled datasets before any claim is presented as detected.
 */
export function extractCandidateClaims(_text: string): CandidateClaim[] {
  return [];
}
