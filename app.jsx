/* Root app — assembles sections, wires Tweaks + theme + active-section nav */
const { useState: aUseState, useEffect: aUseEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "dark",
  "accent": "#22d3ee",
  "hero": "graph"
}/*EDITMODE-END*/;

const ACCENTS = ["#22d3ee", "#2dd4bf", "#14b8a6", "#38bdf8", "#818cf8"];

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const data = window.PORTFOLIO;
  const [active, setActive] = aUseState("about");

  // apply theme + accent to :root
  aUseEffect(() => {
    document.documentElement.setAttribute("data-theme", t.theme);
  }, [t.theme]);
  aUseEffect(() => {
    document.documentElement.style.setProperty("--accent", t.accent);
  }, [t.accent]);

  // active section tracking
  aUseEffect(() => {
    const ids = data.nav.map((n) => n.id).concat("top");
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id === "top" ? "" : e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const toggleTheme = () => setTweak("theme", t.theme === "dark" ? "light" : "dark");

  return (
    <>
      <div className="bg-grid" />
      <div className="bg-glow" />
      <Header data={data} theme={t.theme} onToggleTheme={toggleTheme} activeSection={active} />
      <main>
        <Hero data={data} variant={t.hero} accent={t.accent} key={t.hero} />
        <About data={data} />
        <Experience data={data} />
        <Projects data={data} />
        <Skills data={data} />
        <Blog data={data} />
        <Contact data={data} />
      </main>
      <Footer data={data} />

      <TweaksPanel>
        <TweakSection label="Theme" />
        <TweakRadio label="Mode" value={t.theme} options={["dark", "light"]}
                    onChange={(v) => setTweak("theme", v)} />
        <TweakColor label="Accent" value={t.accent} options={ACCENTS}
                    onChange={(v) => setTweak("accent", v)} />
        <TweakSection label="Hero" />
        <TweakRadio label="Layout" value={t.hero} options={["graph", "terminal", "bold"]}
                    onChange={(v) => setTweak("hero", v)} />
        <p className="tweak-hint mono">graph = animated agent network · terminal = live pipeline log · bold = big type</p>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
