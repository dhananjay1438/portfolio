'use client';

import { useState, useEffect } from 'react';
import { PORTFOLIO } from '@/lib/data';
import { useTheme } from '@/components/theme-provider';
import Header from '@/components/header';
import Hero from '@/components/hero';
import About from '@/components/about';
import Experience from '@/components/experience';
import Projects from '@/components/projects';
import Skills from '@/components/skills';
import Blog from '@/components/blog';
import Contact from '@/components/contact';
import Footer from '@/components/footer';

export default function Home() {
  const data = PORTFOLIO;
  const { accent } = useTheme();
  const [activeSection, setActiveSection] = useState('about');

  // Active section tracking via IntersectionObserver
  useEffect(() => {
    const ids = data.nav.map((n) => n.id).concat('top');
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting)
            setActiveSection(e.target.id === 'top' ? '' : e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [data.nav]);

  return (
    <>
      <div className="bg-grid" />
      <div className="bg-glow" />
      <Header activeSection={activeSection} />
      <main>
        <Hero data={data} variant="terminal" accent={accent} />
        <About data={data} />
        <Experience data={data} />
        <Projects data={data} />
        <Skills data={data} />
        <Blog data={data} />
        <Contact data={data} />
      </main>
      <Footer data={data} />
    </>
  );
}
