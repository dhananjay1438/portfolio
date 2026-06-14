"use client";

import { Reveal } from '@/components/reveal';
import Icon from '@/components/icons';

export default function Projects({ data }) {
  return (
    <section className="section projects" id="projects">
      <div className="wrap">
        <div className="section-head">
          <Reveal as="span" className="kicker">03 — Featured Projects</Reveal>
          <Reveal><h2 className="section-title">Production systems, not demos.</h2></Reveal>
        </div>
        <div className="project-grid">
          {data.projects.map((p, i) => (
            <Reveal className="project-card" key={i} delay={(i % 2) * 80}>
              <div className="pc-glow" />
              <div className="pc-head">
                <span className="pc-index mono">0{i + 1}</span>
                <span className="pc-tag mono">{p.tag}</span>
              </div>
              <h3 className="pc-name">{p.name}</h3>
              <p className="pc-desc">{p.desc}</p>
              <div className="pc-stack">
                {p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}
              </div>
              <span className="pc-cta mono">View case study <Icon.ArrowUpRight /></span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
