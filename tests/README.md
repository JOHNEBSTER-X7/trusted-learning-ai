# Test plan

Current CI only checks the presence of core documentation. Application tests are not yet configured.

Before enabling media analysis, add tests for:
- API health and response contracts.
- Unsupported MIME types, oversized uploads and malformed requests.
- Evidence citation integrity and abstention behaviour.
- Prompt injection and malicious media handling.
- Language-specific quality and harmful-output regression cases.
- Privacy, retention and deletion guarantees.
