export type EvidenceAssessment =
  | "supported-by-retrieved-evidence"
  | "contradicted-by-retrieved-evidence"
  | "insufficient-or-conflicting-evidence"
  | "not-a-factual-claim";

export interface EvidenceSource {
  id: string;
  title: string;
  publisher: string;
  url: string;
  publishedAt?: string;
  retrievedAt: string;
  excerpt: string;
}

export interface ClaimReview {
  claim: string;
  assessment: EvidenceAssessment;
  explanation: string;
  sources: EvidenceSource[];
  limitations: string[];
}
