/* eslint-disable */
/* global React */

const { useState, useEffect } = React;

/* ─────────────────────────────────────────────────────────────────────
   Hero, Feature (D-Auth), Timeline, NPM, Now, Contact sections
   ─────────────────────────────────────────────────────────────────── */

function Hero() {
  const [typed, setTyped] = useState('');
  const full = "dheeraj.shrivastva";
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyped(full.slice(0, i));
      if (i >= full.length) clearInterval(t);
    }, 55);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="section hero" id="hero">
      <div className="prompt-line">
        <span className="ok">✓</span> system online &nbsp;·&nbsp;
        <span className="arr">→</span> /home/dheeraj/portfolio &nbsp;·&nbsp;
        rendered with <span style={{color:'var(--accent)'}}>react</span>, served warm.
      </div>
      <h1>
        <span style={{color:'var(--muted)'}}>$ whoami</span><br/>
        <span className="accent">{typed}</span><span className="cursor" />
      </h1>
      <p className="hero-sub">
        <b>Full-stack developer</b>, 4.5 years (React, React Native, Next.js, Node.js, NestJS).
        Published an NPM package (<span className="tk">d-auth</span>) that handles auth so other
        teams don't have to. Ship daily with <b>Claude + Cursor</b> as collaborators —
        agents are part of the toolchain, not a demo.
      </p>

      <div className="cta-row">
        <a className="btn primary" href="#feature">
          ⌥ see hero project <span className="arr">→</span>
        </a>
        <a className="btn" href="#projects">all projects</a>
        <a className="btn" href="/resume.pdf" download="dheeraj_shrivastva_resume.pdf">
          ↓ download resume
        </a>
        <a className="btn" href="mailto:mailtodheeraj2@gmail.com">contact</a>
      </div>

      <div className="stats">
        <div className="stat">
          <div className="v"><span className="accent">4.5</span> yrs</div>
          <div className="l">production exp</div>
        </div>
        <div className="stat">
          <div className="v">1k<span className="accent">+</span> DAU</div>
          <div className="l">platform served</div>
        </div>
        <div className="stat">
          <div className="v">1 npm pkg</div>
          <div className="l">published &amp; maintained</div>
        </div>
        <div className="stat">
          <div className="v">9.54<span className="accent">/10</span></div>
          <div className="l">B.Tech CGPA · ECE</div>
        </div>
      </div>
    </section>
  );
}

/* ─── feature: D-Auth ────────────────────────────────────────────────── */

function Feature() {
  return (
    <section className="section" id="feature">
      <div className="section-label">
        <span className="num">// 01</span>
        <span>hero project</span>
        <span className="rule" />
        <span style={{color:'var(--muted)'}}>open-source · npm</span>
      </div>

      <div className="feature">
        <div className="feature-head">
          <span className="tag">featured</span>
          <span>~/projects/d-auth</span>
          <span className="live">
            <span className="dot" /> live · maintained
          </span>
        </div>
        <div className="feature-grid">
          <div className="feature-left">
            <h2>D-Auth <span className="acc">// auth, packaged.</span></h2>
            <p className="sub">
              Authentication middleware for Express. Passport.js + OAuth (Google/Facebook)
              + RBAC + password reset flows — modular, drop-in, opinionated where it matters.
              Built because every project re-implements the same primitives.
            </p>

            <div className="meta">
              <div>
                <div className="k">package</div>
                <div className="v accent">d-auth</div>
              </div>
              <div>
                <div className="k">since</div>
                <div className="v">2024</div>
              </div>
              <div>
                <div className="k">status</div>
                <div className="v">production · 2 dependents</div>
              </div>
            </div>

            <div className="chips">
              <span className="chip">Node.js</span>
              <span className="chip">Express</span>
              <span className="chip">Passport.js</span>
              <span className="chip">JWT</span>
              <span className="chip">OAuth 2.0</span>
              <span className="chip">MongoDB</span>
              <span className="chip">RBAC</span>
            </div>

            <div className="cta-row" style={{marginTop: 8}}>
              <a className="btn primary" href="https://www.npmjs.com/package/@dheerajshrivastva-dev/d-auth" target="_blank" rel="noreferrer">
                npm <span className="arr">↗</span>
              </a>
              <a className="btn" href="https://github.com/dheerajshrivastva-dev" target="_blank" rel="noreferrer">
                source <span className="arr">↗</span>
              </a>
            </div>
          </div>
          <div className="feature-right">
            <div className="term">
              <div className="term-head">
                <span style={{color:'var(--signal-3)'}}>●</span>
                <span style={{color:'var(--accent)'}}>●</span>
                <span style={{color:'var(--signal-1)'}}>●</span>
                <span style={{marginLeft:8}}>~/your-app — zsh</span>
              </div>
              <div className="term-body">
                <div><span className="p">$</span> npm i d-auth</div>
                <div className="c">added 1 package · 0 vulnerabilities</div>
                <br/>
                <div><span className="p">$</span> cat app.js</div>
                <div className="c">// 4 lines. that's it.</div>
                <div><span className="w">const</span> dauth <span className="p">=</span> require(<span className="s">'d-auth'</span>);</div>
                <div>app.use(dauth.<span className="w">passport</span>(config));</div>
                <div>app.use(<span className="s">'/auth'</span>, dauth.<span className="w">routes</span>);</div>
                <div>app.use(dauth.<span className="w">rbac</span>([<span className="s">'admin'</span>]));</div>
                <br/>
                <div><span className="p">$</span> node app.js</div>
                <div className="s">→ auth ready · oauth · rbac · reset</div>
                <div style={{display:'inline-block', width:8, height:14, background:'var(--accent)', verticalAlign:'middle', animation:'blink 1s steps(1) infinite'}}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── timeline ──────────────────────────────────────────────────────── */

const TIMELINE = [
  {
    now: true,
    date: 'Dec 2022 — present',
    title: 'Software Engineer',
    org: 'IESoft Technologies · Remote',
    body: [
      'Led full-stack on admin panels + mobile — system perf +30%.',
      'Authored & published d-auth NPM package.',
      'Backend APIs in Node + GraphQL · microservices.',
      'GitHub Actions CI/CD · Docker deploys.',
      'AWS (S3, Lambda, Amplify) + Zoho CRM automation.',
      'Mentor junior devs through code review.'
    ]
  },
  {
    date: 'Jul 2022 — Nov 2022',
    title: 'Software Engineer Intern',
    org: 'IESoft Technologies · Remote',
    body: [
      'React + RN UI components — load time −40%.',
      'REST + GraphQL integrations.',
      'Agile, cross-functional collab.'
    ]
  },
  {
    date: 'Jul 2018 — Jul 2022',
    title: 'B.Tech, Electronics & Communication Engineering',
    org: 'Maharshi Dayanand University, Rohtak · CGPA 9.54/10',
    body: ['Foundation in signals, hardware, math, and 01110011 01101111 01100110 01110100 01110111 01100001 01110010 01100101.']
  }
];

function Timeline() {
  return (
    <section className="section" id="timeline">
      <div className="section-label">
        <span className="num">// 04</span>
        <span>timeline</span>
        <span className="rule" />
        <span style={{color:'var(--muted)'}}>4.5 years · 1 employer · compounding</span>
      </div>
      <div className="timeline">
        {TIMELINE.map((t, i) => (
          <div key={i} className={`tl-item ${t.now ? 'now' : ''}`}>
            <div className="tl-date">{t.date}{t.now && ' · current'}</div>
            <div className="tl-title">{t.title}</div>
            <div className="tl-org">{t.org}</div>
            <div className="tl-body">
              <ul>
                {t.body.map((b, j) => <li key={j}>{b}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── npm + now (split) ─────────────────────────────────────────────── */

function NpmAndNow() {
  return (
    <section className="section" id="npm">
      <div className="section-label">
        <span className="num">// 05</span>
        <span>open source · now</span>
        <span className="rule" />
        <span style={{color:'var(--muted)'}}>what i ship & what i'm shipping</span>
      </div>

      <div className="split-2">
        <div className="card">
          <h3><span className="acc">▣</span> open source</h3>
          <div className="body">
            <ul>
              <li>
                <span className="k">d-auth</span>
                <span className="v">
                  Auth middleware (Passport · OAuth · RBAC · reset)
                  <small>node · express · published 2024 · maintained</small>
                </span>
              </li>
              <li>
                <span className="k">notes</span>
                <span className="v">
                  Always open to contributions & feedback
                  <small>issues + PRs welcome</small>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="card">
          <h3><span className="acc">▶</span> now</h3>
          <div className="body">
            <ul>
              <li>
                <span className="k">building</span>
                <span className="v">
                  Ganga Nursary Online → multi-vendor plant e-commerce
                  <small>next.js · razorpay · audit logs · live at dev.plantonline.in</small>
                </span>
              </li>
              <li>
                <span className="k">migrating</span>
                <span className="v">
                  Health platform → Next.js 14
                  <small>app router · server components · perf passes</small>
                </span>
              </li>
              <li>
                <span className="k">learning</span>
                <span className="v">
                  Multi-agent orchestration patterns
                  <small>Claude · MCP · custom tooling per repo</small>
                </span>
              </li>
              <li>
                <span className="k">writing</span>
                <span className="v">
                  Notes on d-auth internals
                  <small>passport plugins · RBAC composition</small>
                </span>
              </li>
              <li>
                <span className="k">availability</span>
                <span className="v" style={{color:'var(--signal-1)'}}>
                  Open to interesting full-stack collaborations
                  <small>full-time · async · remote-friendly</small>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── contact ───────────────────────────────────────────────────────── */

function Contact() {
  return (
    <section className="section" id="contact">
      <div className="section-label">
        <span className="num">// 06</span>
        <span>contact · EOF</span>
        <span className="rule" />
        <span style={{color:'var(--muted)'}}>end of /portfolio</span>
      </div>
      <div className="contact-card">
        <h2><span className="acc">$</span> echo "let's build something."</h2>
        <p>
          I read every email. Best for: product collabs, full-stack contracts,
          interesting auth/infra problems, and anything where shipping matters more than slides.
        </p>
        <div className="contact-grid">
          <a className="btn primary" href="mailto:mailtodheeraj2@gmail.com">
            ✉ mailtodheeraj2@gmail.com
          </a>
          <a className="btn" href="https://linkedin.com/in/dheeraj-shrivastva" target="_blank" rel="noreferrer">
            in/ dheeraj-shrivastva
          </a>
          <a className="btn" href="https://github.com/dheerajshrivastva-dev" target="_blank" rel="noreferrer">
            github · dheerajshrivastva-dev
          </a>
          <a className="btn" href="https://www.npmjs.com/~dheerajshrivastva-dev" target="_blank" rel="noreferrer">
            npm · ~dheerajshrivastva-dev
          </a>
          <a className="btn" href="/resume.pdf" download="dheeraj_shrivastva_resume.pdf">
            ↓ download resume
          </a>
          <a className="btn" href="tel:+918209371420">
            ☎ +91 820 937 1420
          </a>
        </div>
        <div style={{color:'var(--muted)', fontSize:11, borderTop:'1px dashed var(--border-2)', paddingTop:16, marginTop:8}}>
          // based in Sheohar, Bihar, India · open async · timezone IST
        </div>
      </div>
    </section>
  );
}

window.Hero = Hero;
window.Feature = Feature;
window.Timeline = Timeline;
window.NpmAndNow = NpmAndNow;
window.Contact = Contact;
