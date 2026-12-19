export type EvidenceStatus =
  | "supported"
  | "contradicted"
  | "insufficient"
  | "not-a-factual-claim";

export interface CandidateClaim {
  id: string;
  text: string;
  status: EvidenceStatus;
  explanation: string;
  sources: Array<{ title: string; publisher: string; url: string; publishedAt?: string }>;
}

export interface AnalysisResult {
  id: string;
  status: "demo" | "queued" | "complete" | "failed";
  summary: string;
  claims: CandidateClaim[];
  safetyNote: string;
}

/**
 * Safe deterministic demo response. It deliberately does not infer truth from
 * user media. Replace with a reviewed evidence pipeline before production use.
 */
export function createDemoAnalysis(): AnalysisResult {
  return {
    id: crypto.randomUUID(),
    status: "demo",
    summary:
      "This demonstration shows how TRUSTED will explain a claim-checking workflow. No media has been analysed and no factual verdict has been produced.",
    claims: [
      {
        id: "demo-claim-1",
        text: "Example: “A message says a school will close tomorrow.”",
        status: "insufficient",
        explanation:
          "The statement needs a date, location and an authoritative school or education authority notice. This demo has not retrieved evidence.",
        sources: []
      }
    ],
    safetyNote:
      "Demonstration only. Check important information with a trusted adult and an appropriate authoritative source."
  };
}
