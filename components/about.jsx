"use client";

import { Reveal, CountUp } from '@/components/reveal';
import Image from 'next/image';

export default function About({ data }) {
  return (
    <section className="section about" id="about">
      <div className="wrap about-grid">
        <div className="about-media">
          <Reveal>
            <div className="photo-frame" style={{ position: 'relative' }}>
              <Image src="/headshot.jpg" alt="Dhananjay Panage" fill style={{ objectFit: 'cover' }} />
              <span className="photo-tag mono">Mumbai, IN</span>
            </div>
          </Reveal>
        </div>
        <div className="about-body">
          <Reveal as="span" className="kicker">01 — About</Reveal>
          <Reveal><h2 className="section-title">Senior engineer for the<br /><span className="accent">agentic</span> era.</h2></Reveal>
          <Reveal delay={80}><p className="about-text">{data.about}</p></Reveal>
          <Reveal delay={160}>
            <div className="stat-band">
              {data.stats.map((s, i) => (
                <div className="stat" key={i}>
                  <div className="stat-num"><CountUp value={s.value} prefix={s.prefix || ""} suffix={s.suffix || ""} /></div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
