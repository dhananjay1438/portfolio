/* Header + Hero (3 variants) + animated agent-graph canvas + terminal */
const { useRef: hUseRef, useEffect: hUseEffect, useState: hUseState } = React;

/* ---------------- Animated agent graph (canvas) ---------------- */
function AgentGraph({ faint = false, accent }) {
  const canvasRef = hUseRef(null);
  hUseEffect(() => {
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

/* ---------------- Terminal panel ---------------- */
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
function Terminal() {
  const [count, setCount] = hUseState(0);
  hUseEffect(() => {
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

/* ---------------- Header ---------------- */
function Header({ data, theme, onToggleTheme, activeSection }) {
  const [scrolled, setScrolled] = hUseState(false);
  const [open, setOpen] = hUseState(false);
  hUseEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 74, behavior: "smooth" });
  };
  return (
    <header className={"site-header" + (scrolled ? " scrolled" : "")}>
      <div className="wrap header-inner">
        <a href="#top" className="brand" onClick={go("top")} aria-label="Home">
          <span className="brand-mark">DP</span>
          <span className="brand-name">Dhananjay<span className="accent">.</span></span>
        </a>
        <nav className={"nav" + (open ? " open" : "")}>
          {data.nav.map((n) => (
            <a key={n.id} href={"#" + n.id} onClick={go(n.id)}
               className={"nav-link" + (activeSection === n.id ? " active" : "")}>{n.label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-btn theme-toggle" onClick={onToggleTheme} aria-label="Toggle theme"
                  data-tip={theme === "dark" ? "Light mode" : "Dark mode"}>
            {theme === "dark" ? <Icon.Sun /> : <Icon.Moon />}
          </button>
          <a className="btn btn-primary header-cta" href={data.person.links.resume} target="_blank" rel="noreferrer">
            <Icon.Download /> Resume
          </a>
          <button className={"hamburger" + (open ? " open" : "")} onClick={() => setOpen(!open)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Hero({ data, variant, accent }) {
  const p = data.person;
  const Eyebrow = (
    <div className="hero-eyebrow">
      <span className="status-dot" />
      <span className="mono">Open to senior Gen-AI roles</span>
      <span className="sep">·</span>
      <span className="mono">{p.location}</span>
    </div>
  );
  const Headline = (
    <h1 className="hero-name">
      {p.nameUpper.split(" ").map((w, i) => (
        <span className="hero-name-line" key={i}>{w}</span>
      ))}
    </h1>
  );
  const Sub = (
    <>
      <p className="hero-title">{p.title}<span className="accent"> /</span> <span className="hero-tagline">{p.tagline}</span></p>
      <p className="hero-meta mono">{p.subtitle}</p>
    </>
  );
  const Actions = (
    <div className="hero-actions">
      <a className="btn btn-primary" href="#projects" onClick={(e) => { e.preventDefault(); const el = document.getElementById("projects"); window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 74, behavior: "smooth" }); }}>
        View Projects <Icon.Arrow />
      </a>
      <a className="btn btn-ghost" href={p.links.resume} target="_blank" rel="noreferrer">
        <Icon.Download /> Download Resume
      </a>
      <SocialRow links={p.links} email={p.email} className="hero-social" />
    </div>
  );

  if (variant === "bold") {
    return (
      <section className="hero hero-bold" id="top">
        <AgentGraph faint accent={accent} />
        <div className="wrap hero-bold-inner">
          <div className="reveal in">{Eyebrow}</div>
          {Headline}
          <div className="hero-bold-sub">{Sub}</div>
          {Actions}
        </div>
        <ScrollCue />
      </section>
    );
  }
  if (variant === "terminal") {
    return (
      <section className="hero hero-split" id="top">
        <div className="wrap hero-split-inner">
          <div className="hero-col-text">
            {Eyebrow}{Headline}<div className="hero-bold-sub">{Sub}</div>{Actions}
          </div>
          <div className="hero-col-visual"><Terminal /></div>
        </div>
        <ScrollCue />
      </section>
    );
  }
  // graph (default)
  return (
    <section className="hero hero-split" id="top">
      <div className="wrap hero-split-inner">
        <div className="hero-col-text">
          {Eyebrow}{Headline}<div className="hero-bold-sub">{Sub}</div>{Actions}
        </div>
        <div className="hero-col-visual">
          <div className="graph-card">
            <div className="graph-card-head">
              <span className="mono graph-card-title">multi-agent orchestration</span>
              <span className="mono graph-card-tag">LangGraph</span>
            </div>
            <AgentGraph accent={accent} />
          </div>
        </div>
      </div>
      <ScrollCue />
    </section>
  );
}

function ScrollCue() {
  return (
    <a className="scroll-cue" href="#about" aria-label="Scroll" onClick={(e) => { e.preventDefault(); const el = document.getElementById("about"); window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 60, behavior: "smooth" }); }}>
      <span className="scroll-cue-track"><span className="scroll-cue-thumb" /></span>
      <span className="mono">scroll</span>
    </a>
  );
}

Object.assign(window, { Header, Hero, AgentGraph, Terminal });
