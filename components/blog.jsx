"use client";

import { Reveal } from '@/components/reveal';
import Icon from '@/components/icons';

export default function Blog({ data }) {
  return (
    <section className="section blog" id="blog">
      <div className="wrap">
        <div className="section-head">
          <Reveal as="span" className="kicker">05 — Blog</Reveal>
          <Reveal><h2 className="section-title">Notes on building agents.</h2></Reveal>
        </div>
        <Reveal>
          <div className="blog-empty">
            <div className="blog-empty-icon"><Icon.Pen /></div>
            <div className="blog-empty-body">
              <h3 className="blog-empty-title">Writing in progress.</h3>
              <p className="blog-empty-text">
                Deep-dives on multi-agent orchestration, RAG that survives production, and
                event-driven backends are on the way. The shelf is being stocked.
              </p>
              <div className="blog-empty-actions">
                <a className="btn btn-ghost" href="#contact" onClick={(e) => { e.preventDefault(); const el = document.getElementById("contact"); window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 60, behavior: "smooth" }); }}>
                  Get notified <Icon.Arrow />
                </a>
                <a className="blog-empty-link mono" href={data.person.links.github} target="_blank" rel="noreferrer">
                  meanwhile, browse the code <Icon.ArrowUpRight />
                </a>
              </div>
            </div>
          </div>
          <div className="blog-ghosts">
            {["Coming soon", "Coming soon", "Coming soon"].map((g, i) => (
              <div className="blog-ghost" key={i}>
                <div className="bg-line w70" />
                <div className="bg-line w40" />
                <span className="bg-pill mono">{g}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
