"use client";

import Icon from '@/components/icons';

export function SocialRow({ links, email, size = 20, className = '' }) {
  const items = [
    { key: "github", label: "GitHub", href: links.github, I: Icon.GitHub },
    { key: "linkedin", label: "LinkedIn", href: links.linkedin, I: Icon.LinkedIn },
    { key: "stackoverflow", label: "Stack Overflow", href: links.stackoverflow, I: Icon.StackOverflow },
    { key: "email", label: "Email", href: "mailto:" + email, I: Icon.Mail },
  ];
  return (
    <div className={"social-row " + className}>
      {items.map(({ key, label, href, I }) => (
        <a key={key} className="social-link" href={href} target={key === "email" ? undefined : "_blank"}
           rel="noreferrer" aria-label={label} data-tip={label}>
          <I width={size} height={size} />
        </a>
      ))}
    </div>
  );
}
