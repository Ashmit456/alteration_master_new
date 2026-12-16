"use client";

import Reveal from "@/components/Reveal";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="container section">
      <Reveal as="h1" className="section-title">Unable to load this page</Reveal>
      <p>Please try again.</p>
      <button className="button" onClick={reset}>Try again</button>
    </div>
  );
}
