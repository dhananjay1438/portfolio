"use client";

import { SocialRow } from '@/components/social-row';

export default function Footer({ data }) {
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
