"use client";

import { useState } from "react";

/** Which cache a Kyverno replica reads after it hears about a policy exception. */
export function RaceDemo() {
  const [fixed, setFixed] = useState(false);
  return (
    <div className="demo">
      <div className="demo-controls">
        <fieldset>
          <legend>Kyverno replica</legend>
          <div className="seg">
            <button type="button" aria-pressed={!fixed} onClick={() => setFixed(false)}>Before my fix</button>
            <button type="button" aria-pressed={fixed} onClick={() => setFixed(true)}>After</button>
          </div>
        </fieldset>
      </div>
      <div className="race" data-fixed={fixed}>
        <div className="race-box"><strong>Cache A</strong><span>Sends the update</span><em>Has the new exception</em></div>
        <div className="race-box" data-stale="true"><strong>Cache B</strong><span>Running behind</span><em>Exception missing</em></div>
        <div className="race-link" aria-hidden="true" />
        <div className="race-box race-out">
          <strong>Replica</strong>
          <span>Reads from cache {fixed ? "A" : "B"}</span>
          <em role="status">{fixed ? "Applies the exception" : "Keeps enforcing the old policy"}</em>
        </div>
      </div>
    </div>
  );
}
