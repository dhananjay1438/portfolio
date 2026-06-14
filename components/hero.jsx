"use client";

import Icon from '@/components/icons';
import { SocialRow } from '@/components/social-row';
import AgentGraph from '@/components/agent-graph';
import Terminal from '@/components/terminal';

function ScrollCue() {
  return (
    <a className="scroll-cue" href="#about" aria-label="Scroll" onClick={(e) => { e.preventDefault(); const el = document.getElementById("about"); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 60, behavior: "smooth" }); }}>
      <span className="scroll-cue-track"><span className="scroll-cue-thumb" /></span>
      <span className="mono">scroll</span>
    </a>
  );
}

export default function Hero({ data, variant = 'terminal', accent }) {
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
      <a className="btn btn-primary" href="#projects" onClick={(e) => { e.preventDefault(); const el = document.getElementById("projects"); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 74, behavior: "smooth" }); }}>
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
