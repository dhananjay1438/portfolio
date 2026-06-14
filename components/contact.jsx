"use client";

import { useState } from 'react';
import { Reveal } from '@/components/reveal';
import Icon from '@/components/icons';
import { SocialRow } from '@/components/social-row';

export default function Contact({ data }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(false);
  const p = data.person;

  const errs = {
    name: form.name.trim().length < 2 ? "Tell me your name" : "",
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? "Enter a valid email" : "",
    message: form.message.trim().length < 8 ? "A line or two helps" : "",
  };
  const valid = !errs.name && !errs.email && !errs.message;

  const submit = (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (!valid) return;
    setSent(true);
  };

  const field = (key, label, type = "text", isArea = false) => {
    const showErr = touched[key] && errs[key];
    const props = {
      id: key,
      value: form[key],
      onChange: (e) => setForm({ ...form, [key]: e.target.value }),
      onBlur: () => setTouched({ ...touched, [key]: true }),
      className: "field-input" + (showErr ? " err" : "") + (form[key] && !errs[key] ? " ok" : ""),
      placeholder: " ",
    };
    return (
      <div className={"field" + (isArea ? " field-area" : "")}>
        {isArea ? <textarea rows="4" {...props} /> : <input type={type} {...props} />}
        <label htmlFor={key} className="field-label">{label}</label>
        <span className="field-msg mono">{showErr ? errs[key] : ""}</span>
      </div>
    );
  };

  return (
    <section className="section contact" id="contact">
      <div className="wrap contact-grid">
        <div className="contact-left">
          <Reveal as="span" className="kicker">06 — Contact</Reveal>
          <Reveal><h2 className="section-title">Let's build something<br /><span className="accent">that ships.</span></h2></Reveal>
          <Reveal delay={80}><p className="contact-blurb">
            Have a hard agentic problem, a backend that needs to scale, or a role you think fits?
            Drop a note — I read everything.
          </p></Reveal>
          <Reveal delay={140}>
            <a className="contact-email mono" href={"mailto:" + p.email}><Icon.Mail width="18" height="18" /> {p.email}</a>
            <SocialRow links={p.links} email={p.email} className="contact-social" />
          </Reveal>
        </div>
        <Reveal className="contact-right" delay={120}>
          {sent ? (
            <div className="contact-success">
              <div className="success-check"><Icon.Check /></div>
              <h3>Message sent.</h3>
              <p>Thanks, {form.name.split(" ")[0] || "there"} — I'll get back to you within a day or two.</p>
              <button className="btn btn-ghost" onClick={() => { setSent(false); setForm({ name: "", email: "", message: "" }); setTouched({}); }}>Send another</button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={submit} noValidate>
              {field("name", "Your name")}
              {field("email", "Email address", "email")}
              {field("message", "What's on your mind?", "text", true)}
              <button type="submit" className={"btn btn-primary submit-btn" + (valid ? " ready" : "")}>
                Send message <Icon.Arrow />
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
