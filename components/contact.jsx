"use client";

import { Reveal } from '@/components/reveal';
import Icon from '@/components/icons';
import { SocialRow } from '@/components/social-row';

export default function Contact({ data }) {
  const p = data.person;

  return (
    <section className="section contact" id="contact">
      <div className="wrap contact-simple">
        <Reveal as="span" className="kicker">06 — Contact</Reveal>
        <Reveal><h2 className="section-title">Let's build something<br /><span className="accent">that ships.</span></h2></Reveal>
        <Reveal delay={80}><p className="contact-blurb">
          Have a hard agentic problem, a backend that needs to scale, or a role you think fits?
          The fastest way to reach me is email — I read everything.
        </p></Reveal>
        <Reveal delay={140}>
          <a className="contact-email mono" href={"mailto:" + p.email}><Icon.Mail width="18" height="18" /> {p.email}</a>
          <SocialRow links={p.links} email={p.email} className="contact-social" />
        </Reveal>
      </div>
    </section>
  );
}
