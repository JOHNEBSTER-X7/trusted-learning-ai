import type { EvidenceSource } from "./types";

/**
 * Curated evidence retrieval contract. The empty implementation intentionally
 * abstains until a reviewed source catalogue and retrieval implementation exist.
 */
export interface EvidenceRetriever {
  search(query: string, options?: { limit?: number }): Promise<EvidenceSource[]>;
}

export const evidenceRetriever: EvidenceRetriever = {
  async search() {
    return [];
  }
};
