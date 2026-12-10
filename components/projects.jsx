/* eslint-disable */
/* global React */

const { useState, useEffect, useRef, useLayoutEffect } = React;

/* ─────────────────────────────────────────────────────────────────────
   Projects grid + circuit-board pipe overlay
   D-Auth feeds dependents — pipes route orthogonally, pulses travel.
   ─────────────────────────────────────────────────────────────────── */

const PROJECTS = [
  {
    id: 'bmd24',
    code: 'P01',
    name: 'BookMyDay (BMD24)',
    role: 'Sole engineer · Full-stack',
    org: 'Decor & event booking marketplace',
    period: 'Aug 2026 — present',
    status: 'live',
    statusLabel: 'live · bmd24.com',
    href: 'https://bmd24.com',
    blurb: 'Decor and event booking marketplace, built as the sole engineer: NestJS API, Expo/React Native customer and partner apps, a React (Refine, Mantine) admin console, and a marketing site on Cloudflare Workers. About 6 repos and 1,800+ commits since Aug 2026.',
    bullets: [
      ['Razorpay payments · webhooks, instalments, wallet & ledger, refunds, disputes'],
      ['GST invoice PDFs · pincode coverage · time-slot booking'],
      ['Chat-based event planner · SQL ranking + optional LLM understanding'],
      ['GitHub Actions → GHCR → Coolify on a VPS · Cloudflare Tunnel only'],
      ['460+ backend test files · k6 + Go load-testing tool']
    ],
    stack: ['NestJS 11', 'TypeScript', 'TypeORM', 'PostgreSQL', 'Redis', 'BullMQ', 'Socket.IO', 'Expo', 'React Native', 'Refine', 'Mantine', 'Cloudflare Workers', 'Razorpay', 'Docker'],
    deps: [],
    caseStudy: [
      ['Problem', 'Customers booking decor and events need to see what is offered in their area, pick an available date and time slot, pay online, and follow the booking. The business needs partners to receive and complete the jobs, and staff to run the catalogue, orders and money in one place.'],
      ['My role', 'Sole engineer, Aug 2026 to present: the NestJS API, the Expo/React Native customer and partner apps, the React (Refine, Mantine) admin console and the marketing site on Cloudflare Workers. About 6 repos and 1,800+ commits.'],
      ['Architecture', 'NestJS 11 and TypeScript with TypeORM on PostgreSQL; Redis and BullMQ for background jobs; Socket.IO for real-time updates. Razorpay payments with webhooks, instalments, a wallet and ledger, refunds and disputes. GST invoice PDFs, pincode coverage and time-slot booking.'],
      ['Key decisions', 'The chat-based event planner ranks with rule-based SQL; LLM-assisted understanding is optional and only extracts structured JSON through an OpenAI-compatible provider. Budgets are a firm limit with a labelled 25% allowance. Production moved from AWS to a VPS: GitHub Actions builds Docker images to GHCR and deploys to Coolify over Tailscale, then checks a health endpoint after each release. Traffic reaches the server only through a Cloudflare Tunnel, and a CLI provisions the server from YAML and encrypted secrets.'],
      ['Result', 'Live at bmd24.com. 460+ backend test files, including integration tests against real Postgres and Redis in CI, plus a k6 and Go load-testing tool.']
    ],
    // TODO screenshots: add these files to assets/projects/ (missing files show a labelled placeholder)
    previews: [
      { id: 'bmd24-home',    label: 'customer app · home',  src: 'assets/projects/bmd24-home.png' },
      { id: 'bmd24-booking', label: 'booking flow',         src: 'assets/projects/bmd24-booking.png' },
      { id: 'bmd24-admin',   label: 'admin dashboard',      src: 'assets/projects/bmd24-admin.png' },
      { id: 'bmd24-planner', label: 'planner chat',         src: 'assets/projects/bmd24-planner.png' }
    ]
  },
  {
    id: 'plantonline',
    code: 'P02',
    name: 'Ganga Nursary Online',
    role: 'Full-stack · Architecture lead',
    org: 'Plant e-commerce · multi-vendor',
    period: '2025 — in dev',
    status: 'prod',
    statusLabel: 'in dev · live preview',
    href: 'https://dev.plantonline.in',
    blurb: 'Plant nursery e-commerce — 500+ varieties across plants, seeds, planters, fertilizers. Multi-vendor product listings with variants, full order pipeline, Razorpay checkout, and an audit-logged admin panel.',
    bullets: [
      ['Multi-vendor catalog with variant-level inventory'],
      ['Razorpay payments + full order/refund/return APIs'],
      ['Audit log layer across admin actions · traceable changes'],
      ['Next.js storefront · Cloudinary media · SEO-tuned'],
      ['Customer orders, gift flow, free-delivery threshold logic']
    ],
    stack: ['Next.js', 'Node', 'Express', 'MongoDB', 'Razorpay', 'Cloudinary', 'Docker'],
    deps: ['dauth'],
    previews: [
      { id: 'po-home',    label: 'storefront',         src: 'assets/projects/plantonline-home.png' },
      { id: 'po-product', label: 'product · variants', src: 'assets/projects/plantonline-product.png' },
      { id: 'po-admin',   label: 'admin · audit log',  src: 'assets/projects/plantonline-admin.png' }
    ]
  },
  {
    id: 'bevarc',
    code: 'P03',
    name: 'Bevarc',
    role: 'Full-stack · Backend architect · DevOps',
    org: 'Architecture Service Platform',
    period: '2024 — present',
    status: 'live',
    statusLabel: 'live · bevarc.com',
    href: 'https://bevarc.com',
    blurb: 'End-to-end architecture service platform with a dynamic CMS (85% admin-controlled), career portal with applicant tracking, versioned T&C, and a custom analytics dashboard.',
    bullets: [
      ['Admin-controlled content', '85%'],
      ['Bull queue background jobs + Redis cache & rate limiting'],
      ['Job portal with applicant tracking + employee onboarding'],
      ['Dockerized VPS deploy (Hostinger) + watermarked file sharing']
    ],
    stack: ['React (Vite)', 'Express', 'MongoDB', 'Passport', 'Redis', 'Bull', 'Docker'],
    deps: ['dauth'],
    previews: [
      { id: 'bevarc-day',   label: 'home · day',   src: 'assets/projects/bevarc-day.png' },
      { id: 'bevarc-night', label: 'home · night', src: 'assets/projects/bevarc-night.png' },
      { id: 'bevarc-admin', label: 'admin panel',  src: 'assets/projects/bevarc-admin.png' }
    ]
  },
  {
    id: 'karkon',
    code: 'P04',
    name: 'Karkon',
    role: 'Full-stack · SaaS architect',
    org: 'Multi-tenant PM SaaS · Jira-inspired',
    period: '2024 — present',
    status: 'live',
    statusLabel: 'live · karkon.bevarc.com',
    href: 'https://karkon.bevarc.com',
    blurb: 'Multi-tenant task management SaaS with real-time collab, kanban DnD, multi-org/lang/theme, and centralized auth. Built for org-level tracking with subscription hooks ready.',
    bullets: [
      ['Real-time comments + presence (Socket.io + Redis pub/sub)'],
      ['Tenant isolation · multi-org RBAC · sprint workflow'],
      ['Kanban board with DnD, rich editor, link/media previews'],
      ['Multi-language + multi-theme out of the box']
    ],
    stack: ['Express', 'MySQL', 'Sequelize', 'Socket.io', 'Redis', 'React'],
    deps: ['dauth'],
    previews: [
      { id: 'karkon-board',    label: 'kanban · sprint',    src: 'assets/projects/karkon-board.png' },
      { id: 'karkon-realtime', label: 'real-time msgs',     src: 'assets/projects/karkon-realtime.png' },
      { id: 'karkon-multi',    label: 'multi-org · theme',  src: 'assets/projects/karkon-multi.png' }
    ]
  },
  {
    id: 'mdm',
    code: 'P05',
    name: 'Enterprise MDM Platform',
    role: 'Full-stack systems · Architecture lead',
    org: 'Mobile Device Management',
    period: '2024 — present',
    status: 'live',
    statusLabel: 'shipped · enterprise',
    blurb: 'Device-side RN agent + NestJS + Nuxt admin dashboard. Secure provisioning, event-driven messaging for emails / notifications / FCM, role-scoped admin control, sync-health tracking.',
    bullets: [
      ['Event-bus messaging · emails, notifications, FCM dispatch'],
      ['Real-time device commands over Firebase Cloud Messaging'],
      ['Secure registration · device identity binding · JWT + RBAC'],
      ['Dockerized stack · deployed via Coolify on VPS']
    ],
    stack: ['React Native', 'Kotlin', 'NestJS', 'Nuxt', 'PostgreSQL', 'TypeORM', 'FCM', 'Docker'],
    deps: [],
    previews: [
      { id: 'mdm-agent', label: 'device agent · RN', src: 'assets/projects/mdm-agent.png' },
      { id: 'mdm-admin', label: 'admin dashboard',   src: 'assets/projects/mdm-admin.png' }
    ]
  },
  {
    id: 'health',
    code: 'P06',
    name: 'Health & Wellness Platform',
    role: 'Lead frontend',
    org: 'IESoft Technologies',
    period: '2023 — present',
    status: 'live',
    statusLabel: 'live · 1k+ DAU',
    blurb: 'Patient-facing wellness platform serving 1,000+ daily users. Mid-migration to Next.js 14 with improved architecture and performance.',
    bullets: [
      ['Engagement up', '25%'],
      ['Redux state management + Docker CI/CD'],
      ['Next.js 14 migration in flight · app router']
    ],
    stack: ['React', 'React Native', 'Redux', 'Node', 'Azure', 'MSSQL', 'GraphQL', 'Docker'],
    deps: [],
    previews: [
      { id: 'health-app',   label: 'patient app',    src: 'assets/projects/health-app.png' },
      { id: 'health-admin', label: 'clinician view', src: 'assets/projects/health-admin.png' }
    ]
  }
];

function Lightbox({ images, index, onClose, onNav }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNav(-1);
      if (e.key === 'ArrowRight') onNav(1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onNav]);

  if (!images.length) return null;
  const cur = images[index];

  return (
    <div className="lb-overlay" onClick={onClose}>
      <div className="lb-bar">
        <span className="lb-meta">{cur.label} · {index + 1}/{images.length}</span>
        <button className="lb-x" onClick={onClose}>esc ✕</button>
      </div>
      <button className="lb-nav lb-prev" onClick={(e) => { e.stopPropagation(); onNav(-1); }}>‹</button>
      <div className="lb-stage" onClick={(e) => e.stopPropagation()}>
        <img src={cur.src} alt={cur.label} />
      </div>
      <button className="lb-nav lb-next" onClick={(e) => { e.stopPropagation(); onNav(1); }}>›</button>
      <div className="lb-dots" onClick={(e) => e.stopPropagation()}>
        {images.map((_, i) => (
          <span key={i} className={`lb-dot ${i === index ? 'on' : ''}`} onClick={() => onNav(i - index)} />
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ p, refMap, onOpenLightbox }) {
  return (
    <div
      ref={(el) => (refMap.current[p.id] = el)}
      className={`proj ${p.deps.length ? 'has-dep' : ''}`}
      data-pid={p.id}
    >
      <div className="proj-head">
        <span className="proj-id">{p.code}</span>
        <h3>{p.name}</h3>
        <span className={`status ${p.status}`}>{p.statusLabel}</span>
      </div>
      <div className="role">{p.role} &nbsp;·&nbsp; {p.org} &nbsp;·&nbsp; {p.period}</div>
      <p>{p.blurb}</p>
      <ul className="bullets">
        {p.bullets.map((b, i) => (
          <li key={i}>
            {b.length === 2 ? (<><b>{b[1]}</b> {b[0]}</>) : b[0]}
          </li>
        ))}
      </ul>
      <div className="chips">
        {p.stack.map(s => <span key={s} className="chip">{s}</span>)}
      </div>
      {p.caseStudy && (
        <details className="case-study">
          <summary>case study</summary>
          {p.caseStudy.map(([k, v]) => (
            <div key={k} className="case-row">
              <div className="case-k">{k}</div>
              <p>{v}</p>
            </div>
          ))}
        </details>
      )}
      {p.previews && p.previews.length > 0 && (
        <div className="proj-previews">
          {p.previews.map((pr, idx) => (
            <div
              key={pr.id}
              className="proj-prev"
              onClick={() => onOpenLightbox(p.id, idx)}
              title="click to expand"
            >
              <img
                src={pr.src}
                alt={pr.label}
                loading="lazy"
                onError={(e) => { e.currentTarget.classList.add('img-missing'); }}
              />
              <span className="proj-prev-label">{pr.label}</span>
              <span className="proj-prev-expand">⛶</span>
            </div>
          ))}
        </div>
      )}
      <div className="footer">
        <div className="deps">
          {p.deps.length > 0 && (
            <>uses: {p.deps.map(d => <b key={d}>d-auth</b>)}</>
          )}
          {p.deps.length === 0 && <>standalone</>}
        </div>
        {p.href && (
          <a className="proj-link" href={p.href} target="_blank" rel="noreferrer">
            visit ↗
          </a>
        )}
      </div>
    </div>
  );
}

/* ── circuit board pipe overlay ──────────────────────────────────────── */

function PCBOverlay({ refMap, sourceRef, accent = '#f0b400', pulseT }) {
  const [paths, setPaths] = useState([]);
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const compute = () => {
      const container = containerRef.current?.parentElement;
      if (!container) return;
      const cb = container.getBoundingClientRect();
      const src = sourceRef.current;
      if (!src) return;
      const sb = src.getBoundingClientRect();

      // d-auth source position: a fixed virtual point above the projects grid
      // We'll use the top-center of the container as the "d-auth" emitter
      const sx = cb.width * 0.5;
      const sy = -30; // above container

      const newPaths = [];
      Object.entries(refMap.current).forEach(([id, el]) => {
        if (!el) return;
        const project = PROJECTS.find(p => p.id === id);
        if (!project || !project.deps.includes('dauth')) return;
        const r = el.getBoundingClientRect();
        const tx = r.left - cb.left + 12;
        const ty = r.top - cb.top + 12;

        // orthogonal route: down, across, down to target
        const midY = sy + 24;
        const d = `M ${sx} ${sy} L ${sx} ${midY} L ${tx} ${midY} L ${tx} ${ty}`;
        newPaths.push({ d, id });
      });

      setPaths(newPaths);
    };
    compute();
    window.addEventListener('resize', compute);
    const ro = new ResizeObserver(compute);
    if (containerRef.current?.parentElement) ro.observe(containerRef.current.parentElement);
    return () => {
      window.removeEventListener('resize', compute);
      ro.disconnect();
    };
  }, []);

  // pulses traveling along each path
  return (
    <svg
      ref={containerRef}
      className="pcb-svg"
      style={{ overflow: 'visible' }}
    >
      <defs>
        <filter id="pcbglow">
          <feGaussianBlur stdDeviation="1.5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {paths.map((p, i) => (
        <g key={p.id}>
          <path d={p.d} className="trace" stroke={accent} />
          <PulseDot pathD={p.d} t={pulseT} delay={i * 0.6} accent={accent} />
        </g>
      ))}
      {/* source label */}
      {paths.length > 0 && (
        <g>
          <rect x={paths[0]?.d.match(/M ([\d.]+)/)?.[1] - 36} y={-50} width="72" height="20" rx="3"
                fill="var(--panel)" stroke={accent} strokeWidth="1" />
          <text x={paths[0]?.d.match(/M ([\d.]+)/)?.[1]} y={-36} textAnchor="middle"
                fill={accent} fontSize="10" fontFamily="var(--mono)" fontWeight="600">
            d-auth
          </text>
        </g>
      )}
    </svg>
  );
}

function PulseDot({ pathD, t, delay = 0, accent }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0, hidden: true });

  useEffect(() => {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pathD);
    const total = path.getTotalLength ? path.getTotalLength() : 0;
    if (!total) return;
    const cycle = 4; // seconds
    const localT = ((t + delay) % cycle) / cycle;
    if (localT < 0.05 || localT > 0.95) {
      setPos(p => ({ ...p, hidden: true }));
      return;
    }
    const point = path.getPointAtLength(localT * total);
    setPos({ x: point.x, y: point.y, hidden: false });
  }, [t, pathD, delay]);

  if (pos.hidden) return null;
  return (
    <circle
      cx={pos.x} cy={pos.y} r="3"
      fill={accent} filter="url(#pcbglow)"
    />
  );
}

function ProjectsGrid({ accent }) {
  const refMap = useRef({});
  const sourceRef = useRef(null);
  const [pulseT, setPulseT] = useState(0);
  const [lb, setLb] = useState(null); // {images, index}

  const openLightbox = (projectId, startIdx) => {
    const project = PROJECTS.find(p => p.id === projectId);
    if (!project || !project.previews) return;
    const images = project.previews.map(pr => ({ src: pr.src, label: pr.label }));
    setLb({ images, index: Math.min(startIdx, images.length - 1) });
  };

  useEffect(() => {
    let raf, last = performance.now();
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      setPulseT(t => t + dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="projects-wrap">
      <div ref={sourceRef} style={{ position: 'absolute', top: -30, left: '50%' }} />
      <PCBOverlay refMap={refMap} sourceRef={sourceRef} accent={accent} pulseT={pulseT} />
      <div className="projects-grid">
        {PROJECTS.map(p => (
          <ProjectCard key={p.id} p={p} refMap={refMap} onOpenLightbox={openLightbox} />
        ))}
      </div>
      {lb && (
        <Lightbox
          images={lb.images}
          index={lb.index}
          onClose={() => setLb(null)}
          onNav={(d) => setLb(s => ({ ...s, index: (s.index + d + s.images.length) % s.images.length }))}
        />
      )}
    </div>
  );
}

window.ProjectsGrid = ProjectsGrid;
window.PROJECTS = PROJECTS;

/* ── archive: compact row list of additional projects ─────────────────── */

const ARCHIVE = [
  {
    code: 'A01', name: 'D-Auth', period: '2024 — present',
    blurb: 'Auth middleware NPM package · Passport + OAuth + RBAC + reset',
    stack: 'Node · Express · Passport · MongoDB · JWT',
    status: 'live', statusLabel: 'npm · live'
  },
  {
    code: 'A02', name: 'SKYD Portal', period: 'Jan — Aug 2024',
    blurb: 'Document sharing platform with real-time chat, JWT + RBAC',
    stack: 'Express · MySQL · Socket.io · React',
    status: 'prod', statusLabel: 'shipped'
  },
  {
    code: 'A03', name: 'Vehicle Trading Platform', period: 'Jul 2022 — Aug 2023',
    blurb: 'Cross-platform mobile + web; microservices on AWS, Zoho CRM (+28% conversion)',
    stack: 'React · React Native · TypeScript · AWS · GraphQL',
    status: 'prod', statusLabel: 'shipped'
  }
];

function ProjectsArchive() {
  return (
    <div className="archive">
      <div className="archive-head">
        <span style={{color:'var(--muted)'}}>// archive</span>
        <span className="rule" />
        <span style={{color:'var(--muted)', fontSize:11}}>{ARCHIVE.length} more · open-source + earlier work</span>
      </div>
      <table className="archive-table">
        <thead>
          <tr>
            <th>id</th>
            <th>name</th>
            <th>period</th>
            <th>stack</th>
            <th>status</th>
          </tr>
        </thead>
        <tbody>
          {ARCHIVE.map(a => (
            <tr key={a.code}>
              <td className="mono dim">{a.code}</td>
              <td>
                <div className="archive-name">{a.name}</div>
                <div className="archive-blurb">{a.blurb}</div>
              </td>
              <td className="mono dim">{a.period}</td>
              <td className="mono dim small">{a.stack}</td>
              <td><span className={`status ${a.status}`}>{a.statusLabel}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

window.ProjectsArchive = ProjectsArchive;
