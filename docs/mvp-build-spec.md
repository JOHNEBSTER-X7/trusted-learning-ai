# MVP Build Specification

## Release 0.1
### Media intake
Allowlisted image/audio/video formats, file-size and duration limits, malware scanning, isolated processing, user notice and deletion controls.

### Interpretation
OCR for images and sampled video frames; speech-to-text; plain-language summary; candidate factual claims with timestamps or frame references.

### Evidence
Curated versioned sources; retrieval with title, publisher, date and URL; claim-to-evidence mapping. Output states: supported by retrieved evidence, contradicted by retrieved evidence, insufficient/conflicting evidence, or not a verifiable factual claim. Never display an authoritative binary truth badge.

### Learning
Explain source-checking and provide one short activity per analysis, with accessible language and audio readout.

### Provenance
Signed resource manifest, SHA-256 digest of approved public educational content, verification endpoint and audit trail. No child data on the registry.

### Metrics
Aggregate request count, latency, evidence coverage, abstention rate, language review and activity completion. Apply minimum cohort thresholds.

## Proposed API
POST /api/v1/media
POST /api/v1/analyses
GET /api/v1/analyses/{id}
GET /api/v1/evidence/{id}
GET /api/v1/activities
POST /api/v1/activities/{id}/completion
POST /api/v1/resources/verify
GET /api/v1/metrics/public
GET /api/v1/health

These are proposed contracts, not implemented endpoints.

## Definition of done
Automated tests pass; displayed evidence is traceable; abstention and failure states are tested; no secrets or personal data in history; accessibility and language reviews completed; safeguarding/privacy sign-off before child-facing pilot.
