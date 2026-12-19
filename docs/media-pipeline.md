# Media Intake and Multimodal Pipeline

## Implemented in this increment
- Allowlist of common image, audio and video MIME types.
- 20 MB request-level file limit.
- Basic file-signature checks for supported formats.
- SHA-256 digest calculated in memory.
- Media kind and metadata response.
- No media persistence, transcription, OCR, frame extraction or AI inference.

## API
- `GET /api/v1/media`: returns accepted MIME types, size limit and explicit capability flags.
- `POST /api/v1/media`: accepts multipart form field `file`; validates the file and returns `validated-not-stored`, media metadata and SHA-256.

## Not production-ready
The API currently buffers the submitted file in memory. It does not provide malware scanning, streaming uploads, rate limiting, authentication, durable storage, deletion workflows, content moderation or a sandboxed worker. Do not expose it to untrusted public traffic or use it with child personal data.

## Next steps
Implement a private object-storage adapter with short-lived upload URLs, malware scanning, queue-based isolated workers, FFmpeg extraction, OCR, speech recognition, reviewed provider adapters, evidence retrieval and deletion lifecycle. Add tests for malformed media and resource exhaustion before enabling uploads publicly.
