"use client";

import { useState, useEffect } from 'react';

const TERMINAL_LINES = [
  { t: "prompt", text: "$ agent run --pipeline deep-research" },
  { t: "dim", text: "→ booting LangGraph state machine" },
  { t: "ok", text: "✓ supervisor: planned 4 sub-tasks" },
  { t: "dim", text: "→ retriever: querying Pinecone (k=8)" },
  { t: "ok", text: "✓ researcher: synthesized 3 sources" },
  { t: "warn", text: "! auditor: coverage gap on §2 — re-dispatch" },
  { t: "ok", text: "✓ auditor: coverage 0.94 ≥ 0.90 threshold" },
  { t: "accent", text: "● answer streamed in 1.8s · p95 ok" },
];

export default function Terminal() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setCount(TERMINAL_LINES.length); return; }
    let i = 0, alive = true;
    const step = () => {
      if (!alive) return;
      i++;
      if (i > TERMINAL_LINES.length) { setTimeout(() => { i = 0; setCount(0); setTimeout(loop, 600); }, 2600); return; }
      setCount(i);
      setTimeout(step, 620);
    };
    const loop = () => { i = 0; setCount(0); setTimeout(step, 400); };
    const id = setTimeout(loop, 500);
    return () => { alive = false; clearTimeout(id); };
  }, []);
  return (
    <div className="terminal">
      <div className="terminal-bar">
        <span className="dot r" /><span className="dot y" /><span className="dot g" />
        <span className="terminal-title mono">agent — deep-research.py</span>
      </div>
      <div className="terminal-body mono">
        {TERMINAL_LINES.slice(0, count).map((l, i) => (
          <div key={i} className={"tline t-" + l.t}>{l.text}</div>
        ))}
        {count < TERMINAL_LINES.length && <span className="caret" />}
      </div>
    </div>
  );
}
