"use client";

import { useState, useEffect } from 'react';
import { useTheme } from '@/components/theme-provider';
import Icon from '@/components/icons';
import { PORTFOLIO } from '@/lib/data';

export default function Header({ activeSection }) {
  const { theme, toggleTheme } = useTheme();
  const data = PORTFOLIO;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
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
          <button className="icon-btn theme-toggle" onClick={toggleTheme} aria-label="Toggle theme"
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
