# TRUSTED Architecture

## Logical components
- Web client: Next.js, React and TypeScript.
- API: Node.js / TypeScript service with authentication, validation and rate limits.
- Media workers: isolated Python workers for FFmpeg-based extraction, OCR and speech-to-text.
- Data: PostgreSQL with Prisma; encrypted S3-compatible object storage for temporary media.
- AI layer: provider-agnostic adapters for transcription, translation, summarisation and claim extraction.
- Evidence layer: curated, versioned source catalogue and retrieval service.
- Provenance: signed manifests and SHA-256 digests for approved public educational resources.
- Operations: CI, secrets management, monitoring, audit events and aggregate metrics.

## Processing flow
Validate media and permissions; scan and isolate; extract text/audio/frames; transcribe and translate; summarise and extract candidate claims; retrieve approved evidence; map evidence to claims; produce an age-appropriate explanation with references and uncertainty; offer a learning activity; delete temporary media according to policy.

## Trust and safety
Do not put personal data, child records or raw media on a public blockchain. Do not train on child submissions by default. High-risk or uncertain outputs require human oversight. Start with synthetic and publicly licensed test data.

## Status
Proposed architecture only; components and endpoints are not implemented.
