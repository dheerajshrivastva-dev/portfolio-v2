/* eslint-disable */
/* global React, ReactDOM, Hero, Feature, Flywheel, ProjectsGrid, Timeline, NpmAndNow, Contact, AIAgent */
/* global useTweaks, TweaksPanel, TweakSection, TweakSlider, TweakColor, TweakToggle */

const { useState, useEffect, useRef } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#6dd47e",
  "spinSpeed": 1,
  "scanlines": true,
  "showAgent": true
}/*EDITMODE-END*/;

const SECTIONS = ['hero', 'feature', 'flywheel', 'projects', 'timeline', 'npm', 'now', 'contact'];

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [section, setSection] = useState('hero');

  // expose accent as CSS variable
  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--accent', t.accent);
    // derive soft + glow from accent
    r.style.setProperty('--accent-soft', t.accent + '22');
    r.style.setProperty('--accent-glow', t.accent + '44');
  }, [t.accent]);

  // observe section in view for AI agent context
  useEffect(() => {
    const els = SECTIONS
      .map(id => document.getElementById(id))
      .filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      // pick the section closest to top with most visible
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setSection(visible[0].target.id);
    }, { rootMargin: '-30% 0px -50% 0px', threshold: [0, 0.2, 0.5, 0.8] });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      {t.scanlines && <div className="crt-scan" />}
      <div className="bg-grid" />

      {/* terminal top bar */}
      <div className="topbar">
        <div className="topbar-inner">
          <div className="lights">
            <span className="light r" />
            <span className="light y" />
            <span className="light g" />
          </div>
          <div className="path">
            <b>dheeraj@portfolio</b>:<span style={{color:'var(--accent)'}}>~</span>$ ./serve
          </div>
          <nav>
            <a href="#feature">/feature</a>
            <a href="#flywheel">/stack</a>
            <a href="#projects">/projects</a>
            <a href="#timeline">/timeline</a>
            <a href="#contact">/contact</a>
          </nav>
        </div>
      </div>

      <main className="shell">
        <Hero />
        <Feature />

        <section className="section" id="flywheel">
          <div className="section-label">
            <span className="num">// 02</span>
            <span>stack · flywheel</span>
            <span className="rule" />
            <span style={{color:'var(--muted)'}}>drag to spin · hover to label</span>
          </div>
          <div className="flywheel-wrap">
            <Flywheel speed={t.spinSpeed} accent={t.accent} />
            <div className="flywheel-side">
              <h2>The wheel <span className="acc">// always turning.</span></h2>
              <p>
                Three concentric orbits — inner is what users touch, middle is the
                logic that moves data, outer is where it all runs. Lines between
                nodes mark combos I actually reach for together.
              </p>
              <div className="legend">
                <div className="legend-item">
                  <span className="sw" /> <span className="nm">r0 · ui layer</span>
                  <span className="ct">React · Next · RN · Expo · TS · AI</span>
                </div>
                <div className="legend-item">
                  <span className="sw" style={{background:'var(--signal-1)', boxShadow:'0 0 6px var(--signal-1)'}}/>
                  <span className="nm">r1 · logic layer</span>
                  <span className="ct">Node · NestJS · GraphQL · Sockets · BullMQ</span>
                </div>
                <div className="legend-item">
                  <span className="sw" style={{background:'var(--signal-2)', boxShadow:'0 0 6px var(--signal-2)'}}/>
                  <span className="nm">r2 · infra layer</span>
                  <span className="ct">Mongo · PG · Redis · Docker · AWS · Cloudflare</span>
                </div>
                <div className="legend-item">
                  <span className="sw" style={{background:'transparent', border:'1px solid var(--accent)', boxShadow:'none'}}/>
                  <span className="nm">↻ orbit</span>
                  <span className="ct">drag to spin · hover for detail</span>
                </div>
              </div>
              <div className="chips" style={{marginTop: 20}} aria-label="More tools I use">
                {['NestJS', 'TypeORM', 'PostgreSQL', 'Redis', 'BullMQ', 'Socket.IO', 'Expo',
                  'Cloudflare (Workers, R2, Tunnels)', 'Docker', 'GitHub Actions CI/CD', 'Coolify', 'k6'
                ].map(s => <span key={s} className="chip">{s}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-label">
            <span className="num">// 03</span>
            <span>projects · all</span>
            <span className="rule" />
            <span style={{color:'var(--muted)'}}>wires show d-auth dependents</span>
          </div>
          <div style={{paddingTop: 60, position:'relative'}}>
            <ProjectsGrid accent={t.accent} />
          </div>
          <ProjectsArchive />
        </section>

        <Timeline />
        <NpmAndNow />
        <Contact />

        <div className="footer">
          <span>// dheeraj.kumar.shrivastva · 2026</span>
          <span>built with react · jetbrains mono · zero frameworks for the chrome</span>
        </div>
      </main>

      {t.showAgent && <AIAgent section={section} />}

      <TweaksPanel>
        <TweakSection label="Accent" />
        <TweakColor
          label="Phosphor color"
          value={t.accent}
          options={['#6dd47e', '#f0b400', '#67d4d4', '#e98c5a']}
          onChange={(v) => setTweak('accent', v)}
        />
        <TweakSection label="Flywheel" />
        <TweakSlider
          label="Spin speed"
          value={t.spinSpeed}
          min={0} max={3} step={0.1}
          unit="x"
          onChange={(v) => setTweak('spinSpeed', v)}
        />
        <TweakSection label="CRT" />
        <TweakToggle
          label="Scanlines"
          value={t.scanlines}
          onChange={(v) => setTweak('scanlines', v)}
        />
        <TweakToggle
          label="AI agent"
          value={t.showAgent}
          onChange={(v) => setTweak('showAgent', v)}
        />
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
