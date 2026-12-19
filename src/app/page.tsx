"use client";

import { useState } from "react";

type DemoResponse = {
  id: string;
  status: string;
  summary: string;
  claims: Array<{ text: string; status: string; explanation: string; sources: unknown[] }>;
  safetyNote: string;
};

export default function Home() {
  const [result, setResult] = useState<DemoResponse | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function runDemo() {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/v1/analyses", { method: "POST" });
      if (!response.ok) throw new Error("The demonstration could not be started.");
      setResult((await response.json()) as DemoResponse);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/">TRUSTED<span> / LEARNING AI</span></a>
        <span className="status">OPEN-SOURCE PROTOTYPE</span>
      </header>

      <section className="hero">
        <p className="eyebrow">MEDIA LITERACY · EVIDENCE · DIGITAL TRUST</p>
        <h1>Pause. Question.<br /><em>Check the evidence.</em></h1>
        <p className="intro">
          Learn how to examine digital information, understand what a claim says,
          and ask whether reliable evidence supports it.
        </p>
        <div className="actions">
          <button onClick={runDemo} disabled={busy}>
            {busy ? "Starting demo…" : "Explore the demo"}
          </button>
          <a className="secondary" href="#principles">Our safety principles ↓</a>
        </div>
        {error && <p className="error" role="alert">{error}</p>}
      </section>

      <section className="steps" aria-label="How TRUSTED works">
        <article><b>01 / Understand</b><h2>What is being said?</h2><p>Separate factual claims from opinions, questions and personal views.</p></article>
        <article><b>02 / Investigate</b><h2>What evidence exists?</h2><p>Look for reliable sources, dates, context and independent confirmation.</p></article>
        <article><b>03 / Reflect</b><h2>What remains uncertain?</h2><p>Recognise gaps and conflicting evidence instead of jumping to conclusions.</p></article>
      </section>

      {result && <section className="result" aria-live="polite">
        <p className="eyebrow">INTERACTIVE DEMONSTRATION · {result.status.toUpperCase()}</p>
        <h2>Example evidence review</h2>
        <p>{result.summary}</p>
        {result.claims.map((claim) => <article className="claim" key={claim.text}>
          <span className="pill">{claim.status.replaceAll("-", " ")}</span>
          <h3>{claim.text}</h3>
          <p>{claim.explanation}</p>
          <small>{claim.sources.length} evidence sources in this demonstration</small>
        </article>)}
        <p className="notice">{result.safetyNote}</p>
      </section>}

      <section id="principles" className="principles">
        <p className="eyebrow">BUILT WITH CARE</p>
        <h2>Learning comes before labelling.</h2>
        <p>TRUSTED does not make authoritative truth judgements. This early demo does not upload or analyse media, collect learner profiles, or store child information.</p>
        <ul>
          <li>Explain uncertainty and show evidence, not unexplained verdicts.</li>
          <li>Keep children’s personal data and raw media off public blockchains.</li>
          <li>Use adult oversight and approved sources for high-risk topics.</li>
          <li>Evaluate language quality with competent local reviewers.</li>
        </ul>
      </section>
      <footer>TRUSTED Learning AI · Prototype foundation · Not for unsupervised child use</footer>
    </main>
  );
}
