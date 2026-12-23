"use client";

import { useState } from "react";

const MAX = 4294967295;
const choices = [
  { label: "UINT_MAX", value: MAX },
  { label: "UINT_MAX − 1", value: MAX - 1 },
  { label: "UINT_MAX − 2", value: MAX - 2 },
];
const n = (value: number) => value.toLocaleString("en-US").replace("-", "−");

/** Runs p + (-i) both ways: the order C requires, and the order ClangIR used. */
export function PointerDemo() {
  const [i, setI] = useState(MAX);
  const [fixed, setFixed] = useState(false);
  const wrapped = (2 ** 32 - i) % 2 ** 32;
  const offset = fixed ? wrapped : -i;

  const steps = fixed
    ? [["Negate as 32-bit", `−i wraps to ${n(wrapped)}`], ["Widen to 64-bit", n(wrapped)], ["Move p", `+${n(wrapped)}`]]
    : [["Widen to 64-bit", n(i)], ["Negate as 64-bit", n(-i)], ["Move p", n(-i)]];

  return (
    <div className="demo">
      <div className="demo-controls">
        <fieldset>
          <legend>Compiler</legend>
          <div className="seg">
            <button type="button" aria-pressed={!fixed} onClick={() => setFixed(false)}>Before my fix</button>
            <button type="button" aria-pressed={fixed} onClick={() => setFixed(true)}>After</button>
          </div>
        </fieldset>
        <fieldset>
          <legend>unsigned i</legend>
          <div className="seg">
            {choices.map((c) => (
              <button type="button" key={c.label} aria-pressed={i === c.value} onClick={() => setI(c.value)}>{c.label}</button>
            ))}
          </div>
        </fieldset>
      </div>

      <pre className="demo-code"><code>int *q = p + (-i);</code></pre>

      <ol className="demo-steps">
        {steps.map(([name, value]) => (
          <li key={name}><span>{name}</span><strong>{value}</strong></li>
        ))}
      </ol>

      <div className="memory" data-fixed={fixed}>
        <div className="cells" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((cell) => (
            <div key={cell} className="cell" data-p={cell === 1} data-q={fixed && cell === 1 + wrapped}>
              <span>p{cell === 1 ? "" : cell === 0 ? "−1" : `+${cell - 1}`}</span>
            </div>
          ))}
          <div className="arrow" style={{ "--to": fixed ? 1 + wrapped : -1 } as React.CSSProperties}>q</div>
        </div>
        <p role="status">
          {fixed
            ? `q lands ${n(offset)} ${offset === 1 ? "element" : "elements"} after p, inside the array.`
            : `q lands ${n(i)} elements before p, far outside the array.`}
        </p>
      </div>
    </div>
  );
}
