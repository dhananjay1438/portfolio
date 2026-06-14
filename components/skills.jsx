"use client";

import { Reveal } from '@/components/reveal';

export default function Skills({ data }) {
  return (
    <section className="section skills" id="skills">
      <div className="wrap">
        <div className="section-head">
          <Reveal as="span" className="kicker">04 — Skills</Reveal>
          <Reveal><h2 className="section-title">The stack I reach for.</h2></Reveal>
        </div>
        <div className="skill-groups">
          {data.skills.map((g, i) => (
            <Reveal className="skill-group" key={i} delay={i * 60}>
              <div className="skill-group-label mono">{g.group}</div>
              <div className="skill-chips">
                {g.items.map((it) => <span className="chip skill-chip" key={it}>{it}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
