"use client";

import { Reveal } from '@/components/reveal';

export default function Experience({ data }) {
  return (
    <section className="section experience" id="experience">
      <div className="wrap">
        <div className="section-head">
          <Reveal as="span" className="kicker">02 — Experience</Reveal>
          <Reveal><h2 className="section-title">Where I've shipped.</h2></Reveal>
        </div>
        <div className="timeline">
          {data.experience.map((job, i) => (
            <Reveal className="tl-item" key={i} delay={i * 90}>
              <div className="tl-marker"><span className={"tl-dot" + (job.current ? " live" : "")} /></div>
              <div className="tl-card">
                <div className="tl-top">
                  <div>
                    <h3 className="tl-role">{job.role}</h3>
                    <div className="tl-org">{job.org}</div>
                  </div>
                  <div className={"tl-period mono" + (job.current ? " current" : "")}>
                    {job.current && <span className="live-dot" />}{job.period}
                  </div>
                </div>
                <ul className="tl-points">
                  {job.points.map((pt, j) => (
                    <li key={j}><span className="tl-bullet" />{pt}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
