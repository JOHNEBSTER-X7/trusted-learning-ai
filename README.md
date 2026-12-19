# TRUSTED Learning AI

**Open-source multimodal media-literacy and digital-trust platform for children and young people.**

> Status: planning / starter specification. This repository is not yet a working prototype and does not establish UNICEF Venture Fund eligibility.

## Purpose
TRUSTED helps children and young people understand digital media, identify claims that warrant checking, find supporting evidence, and practise media-literacy skills. It explains uncertainty rather than presenting automated truth labels as authoritative.

## MVP scope
1. Safe intake of approved test images, audio and short videos.
2. Transcription, OCR, summarisation and claim extraction.
3. Evidence retrieval from a curated, reviewed source set.
4. Child-friendly explanations with source references and uncertainty.
5. Short media-literacy activities.
6. Non-identifying provenance verification for approved educational resources.
7. Aggregated public impact metrics with disclosure controls.

## Initial language plan
English, Yoruba, Hausa and Igbo. Language support must not be advertised as production-ready until evaluated by competent speakers.

## Proposed stack
Next.js / React / TypeScript; Node.js API; Python media workers; PostgreSQL / Prisma; encrypted object storage; pluggable AI providers; containerised deployment.

## Safety boundaries
- No facial recognition, emotion inference, biometric identification or child risk scoring.
- No child personal data, raw media or identifiable records on a public blockchain.
- No training on children's submissions by default.
- Human oversight for high-risk, uncertain or harmful outputs.
- Start with synthetic/publicly licensed test media; no child pilot until approvals and safeguards are in place.

## Project status
This material is a design baseline. No deployment, model performance, pilot partnership, child testing, company eligibility or UNICEF approval is claimed.

## Documents
See `docs/` for product requirements, architecture, MVP specification, IP boundary, safeguarding, pilot and evaluation plans, and application preparation.

## Licence
Software is intended for Apache-2.0 release, subject to legal review and dependency compatibility. See `LICENSE`.
