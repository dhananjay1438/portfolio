/* About, Experience, Projects, Skills, Blog, Contact, Footer */
const { useState: sUseState } = React;

/* ---------------- About + stats ---------------- */
function About({ data }) {
  return (
    <section className="section about" id="about">
      <div className="wrap about-grid">
        <div className="about-media">
          <Reveal>
            <div className="photo-frame">
              <image-slot id="headshot" shape="rounded" radius="20"
                          placeholder="Drop a headshot"
                          style={{ width: "100%", height: "100%", display: "block" }}></image-slot>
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

/* ---------------- Experience timeline ---------------- */
function Experience({ data }) {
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

/* ---------------- Projects ---------------- */
function Projects({ data }) {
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

/* ---------------- Skills ---------------- */
function Skills({ data }) {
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

/* ---------------- Blog (empty state) ---------------- */
function Blog({ data }) {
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

/* ---------------- Contact ---------------- */
function Contact({ data }) {
  const [form, setForm] = sUseState({ name: "", email: "", message: "" });
  const [touched, setTouched] = sUseState({});
  const [sent, setSent] = sUseState(false);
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

/* ---------------- Footer ---------------- */
function Footer({ data }) {
  const p = data.person;
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <span className="brand-mark">DP</span>
          <div>
            <div className="footer-name">{p.name}</div>
            <div className="footer-role mono">{p.title} · {p.location}</div>
          </div>
        </div>
        <SocialRow links={p.links} email={p.email} />
        <div className="footer-meta mono">© {new Date().getFullYear()} — built with care</div>
      </div>
    </footer>
  );
}

Object.assign(window, { About, Experience, Projects, Skills, Blog, Contact, Footer });
