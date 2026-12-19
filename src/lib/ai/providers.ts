export interface TranscriptResult {
  text: string;
  language: string | null;
  confidence: number | null;
}

export interface ExtractedFrame {
  timestampSeconds: number;
  imageReference: string;
}

export interface MediaUnderstandingProvider {
  transcribe(input: { mediaReference: string; languageHint?: string }): Promise<TranscriptResult>;
  describeImage(input: { mediaReference: string }): Promise<string>;
  describeVideo(input: { mediaReference: string; frameLimit: number }): Promise<string>;
}

/**
 * Provider-neutral contract. No provider is configured in this repository yet.
 * Implementations must be reviewed for privacy, data location, retention,
 * child-safety and model-training terms before use with real user media.
 */
export class ProviderNotConfiguredError extends Error {
  constructor() {
    super("No approved AI media provider is configured.");
    this.name = "ProviderNotConfiguredError";
  }
}

export const mediaUnderstandingProvider: MediaUnderstandingProvider = {
  async transcribe() { throw new ProviderNotConfiguredError(); },
  async describeImage() { throw new ProviderNotConfiguredError(); },
  async describeVideo() { throw new ProviderNotConfiguredError(); }
};
