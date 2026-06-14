"use client";

import { useRef, useEffect } from 'react';

export default function AgentGraph({ faint = false, accent }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf, W, H, dpr;

    // graph topology — nods to a LangGraph agent chain
    const nodes = [
      { id: "in",  x: 0.10, y: 0.50, label: "query", kind: "io" },
      { id: "sup", x: 0.34, y: 0.26, label: "supervisor", kind: "core" },
      { id: "ret", x: 0.34, y: 0.74, label: "retriever", kind: "tool" },
      { id: "res", x: 0.60, y: 0.20, label: "researcher", kind: "core" },
      { id: "aud", x: 0.62, y: 0.54, label: "auditor", kind: "core" },
      { id: "sql", x: 0.60, y: 0.84, label: "sql-agent", kind: "tool" },
      { id: "out", x: 0.88, y: 0.50, label: "answer", kind: "io" },
    ];
    const edges = [
      ["in", "sup"], ["in", "ret"], ["sup", "res"], ["sup", "aud"],
      ["ret", "sql"], ["res", "aud"], ["aud", "out"], ["sql", "aud"], ["aud", "res"],
    ];
    const N = Object.fromEntries(nodes.map((n) => [n.id, n]));
    const pulses = edges.map((e, i) => ({ e, t: Math.random(), speed: 0.0016 + Math.random() * 0.0018, delay: i * 40 }));

    function resize() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const px = (n) => n.x * W;
    const py = (n) => n.y * H;
    let t0 = performance.now();

    function frame(now) {
      const time = now - t0;
      ctx.clearRect(0, 0, W, H);
      // edges
      edges.forEach(([a, b]) => {
        const A = N[a], B = N[b];
        ctx.beginPath();
        ctx.moveTo(px(A), py(A));
        ctx.lineTo(px(B), py(B));
        ctx.strokeStyle = faint ? "rgba(120,150,190,0.10)" : "rgba(140,170,210,0.16)";
        ctx.lineWidth = 1;
        ctx.stroke();
      });
      // pulses
      if (!reduce) {
        pulses.forEach((p) => {
          if (time < p.delay) return;
          p.t += p.speed;
          if (p.t > 1) p.t = 0;
          const A = N[p.e[0]], B = N[p.e[1]];
          const x = px(A) + (px(B) - px(A)) * p.t;
          const y = py(A) + (py(B) - py(A)) * p.t;
          const g = ctx.createRadialGradient(x, y, 0, x, y, 7);
          g.addColorStop(0, accent);
          g.addColorStop(1, "transparent");
          ctx.fillStyle = g;
          ctx.globalAlpha = faint ? 0.5 : 0.95;
          ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1;
        });
      }
      // nodes
      nodes.forEach((n, i) => {
        const x = px(n), y = py(n);
        const pulse = reduce ? 0 : (Math.sin(time / 700 + i) * 0.5 + 0.5);
        const r = n.kind === "io" ? 6 : n.kind === "core" ? 7 : 5.5;
        // halo
        ctx.beginPath();
        ctx.arc(x, y, r + 5 + pulse * 3, 0, Math.PI * 2);
        ctx.fillStyle = faint ? "rgba(34,211,238,0.05)" : "color-mix(in srgb," + accent + " 14%, transparent)";
        try { ctx.fill(); } catch (e) {}
        // dot
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        if (n.kind === "core") { ctx.fillStyle = accent; }
        else { ctx.fillStyle = faint ? "rgba(170,190,220,0.5)" : "rgba(210,225,245,0.92)"; }
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = n.kind === "core" ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.12)";
        ctx.stroke();
        // label
        if (!faint) {
          ctx.font = "11px 'JetBrains Mono', monospace";
          ctx.fillStyle = "rgba(190,205,230,0.78)";
          ctx.textAlign = "center";
          ctx.fillText(n.label, x, y - r - 9);
        }
      });
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [faint, accent]);

  return <canvas ref={canvasRef} className="agent-graph-canvas" aria-hidden="true" />;
}
