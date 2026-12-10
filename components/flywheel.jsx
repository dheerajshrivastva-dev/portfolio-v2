/* eslint-disable */
/* global React */

const { useState, useEffect, useRef } = React;

/* ─────────────────────────────────────────────────────────────────────
   Flywheel — orbital atom + constellation overlay
   Stack items orbit around a central "me" node.
   Electrons travel along orbits + arc between nodes.
   ─────────────────────────────────────────────────────────────────── */

const STACK = [
  { id: 'react',    name: 'React / Next.js',     short: 'RX',  ring: 0, group: 'frontend' },
  { id: 'rn',       name: 'React Native',        short: 'RN',  ring: 0, group: 'frontend' },
  { id: 'ts',       name: 'TypeScript',          short: 'TS',  ring: 0, group: 'frontend' },
  { id: 'expo',     name: 'Expo',                short: 'EX',  ring: 0, group: 'frontend' },
  { id: 'ai',       name: 'Claude / Cursor',     short: 'AI',  ring: 0, group: 'ai' },
  { id: 'node',     name: 'Node / Express',      short: 'JS',  ring: 1, group: 'backend' },
  { id: 'nest',     name: 'NestJS',              short: 'NS',  ring: 1, group: 'backend' },
  { id: 'bull',     name: 'BullMQ',              short: 'BQ',  ring: 1, group: 'backend' },
  { id: 'gql',      name: 'GraphQL',             short: 'GQ',  ring: 1, group: 'backend' },
  { id: 'sock',     name: 'Socket.io',           short: 'WS',  ring: 1, group: 'backend' },
  { id: 'mongo',    name: 'MongoDB',             short: 'MG',  ring: 2, group: 'data' },
  { id: 'pg',       name: 'PostgreSQL',          short: 'PG',  ring: 2, group: 'data' },
  { id: 'redis',    name: 'Redis',               short: 'RD',  ring: 2, group: 'data' },
  { id: 'docker',   name: 'Docker',              short: 'DK',  ring: 2, group: 'infra' },
  { id: 'aws',      name: 'AWS',                 short: 'AW',  ring: 2, group: 'infra' },
  { id: 'cf',       name: 'Cloudflare',          short: 'CF',  ring: 2, group: 'infra' }
];

// constellation links — items that frequently appear together
const LINKS = [
  ['react', 'ts'], ['react', 'rn'], ['node', 'ts'], ['node', 'gql'],
  ['node', 'mongo'], ['node', 'pg'], ['node', 'redis'], ['node', 'sock'],
  ['docker', 'aws'], ['ai', 'react'], ['ai', 'node'],
  ['rn', 'expo'], ['nest', 'ts'], ['nest', 'pg'], ['bull', 'redis'], ['docker', 'cf']
];

function Flywheel({ speed = 1, accent = '#f0b400' }) {
  const [t, setT] = useState(0);
  const [hover, setHover] = useState(null);
  const [drag, setDrag] = useState(0); // user offset
  const dragging = useRef(null);
  const raf = useRef(null);

  // animation loop
  useEffect(() => {
    let last = performance.now();
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      setT((v) => v + dt * speed);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [speed]);

  const cx = 320, cy = 320;
  const ringRadii = [115, 195, 270];
  const ringPeriod = [22, 42, 70]; // seconds per revolution; outer slower
  const ringLabels = ['ui', 'logic', 'infra'];

  const positions = {};
  // distribute items per ring
  const byRing = [[], [], []];
  STACK.forEach(s => byRing[s.ring].push(s));
  byRing.forEach((items, ringIdx) => {
    const r = ringRadii[ringIdx];
    const period = ringPeriod[ringIdx];
    const dir = ringIdx % 2 === 0 ? 1 : -1;
    items.forEach((s, i) => {
      const baseAngle = (i / items.length) * Math.PI * 2;
      const angle = baseAngle + dir * (t / period) * Math.PI * 2 + drag * (1 / (ringIdx + 1));
      positions[s.id] = {
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r,
        r
      };
    });
  });

  // electron pulses traveling along each ring
  const electrons = ringRadii.map((r, i) => {
    const dir = i % 2 === 0 ? 1 : -1;
    const angle = dir * (t / ringPeriod[i]) * Math.PI * 2 * 1.4 + i * 1.7;
    return { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r };
  });

  const onPointerDown = (e) => {
    dragging.current = { x: e.clientX, start: drag };
  };
  const onPointerMove = (e) => {
    if (!dragging.current) return;
    const dx = e.clientX - dragging.current.x;
    setDrag(dragging.current.start + dx * 0.01);
  };
  const onPointerUp = () => { dragging.current = null; };

  return (
    <div
      className="flywheel-stage"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      style={{ cursor: dragging.current ? 'grabbing' : 'grab' }}
    >
      <svg viewBox="0 0 640 640">
        <defs>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.9" />
            <stop offset="60%" stopColor={accent} stopOpacity="0.18" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* orbit rings + ring labels */}
        {ringRadii.map((r, i) => (
          <g key={r}>
            <circle
              cx={cx} cy={cy} r={r}
              fill="none"
              stroke="var(--border-2)"
              strokeWidth="1"
              strokeDasharray="2 4"
              opacity="0.7"
            />
            <rect
              x={cx - 32} y={cy - r - 11}
              width="64" height="20" rx="2"
              fill="var(--bg)"
              stroke="var(--border-2)"
              strokeWidth="0.5"
            />
            <text x={cx} y={cy - r + 4} textAnchor="middle"
                  fill="var(--muted)" fontSize="11" fontFamily="var(--mono)"
                  letterSpacing="1">
              {`r${i}·${ringLabels[i]}`}
            </text>
          </g>
        ))}

        {/* constellation lines (under nodes) */}
        {LINKS.map(([a, b], i) => {
          const pa = positions[a], pb = positions[b];
          if (!pa || !pb) return null;
          const dist = Math.hypot(pa.x - pb.x, pa.y - pb.y);
          const opacity = Math.max(0, 0.45 - dist / 800);
          return (
            <line
              key={i}
              x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y}
              stroke={accent}
              strokeWidth="0.8"
              opacity={opacity}
            />
          );
        })}

        {/* core glow */}
        <circle cx={cx} cy={cy} r="75" fill="url(#core)" />
        <circle cx={cx} cy={cy} r="30"
                fill="var(--bg)" stroke={accent} strokeWidth="1.8" filter="url(#glow)" />
        <text x={cx} y={cy + 1} textAnchor="middle"
              fill={accent} fontSize="14" fontFamily="var(--mono)" fontWeight="600">
          ME
        </text>
        <text x={cx} y={cy + 16} textAnchor="middle"
              fill="var(--muted)" fontSize="10" fontFamily="var(--mono)">
          v4.5
        </text>

        {/* electrons */}
        {electrons.map((e, i) => (
          <circle key={i} cx={e.x} cy={e.y} r="4.5"
                  fill={accent} filter="url(#glow)" />
        ))}

        {/* stack nodes — labels always visible */}
        {STACK.map((s) => {
          const p = positions[s.id];
          if (!p) return null;
          const isHover = hover === s.id;
          // place full-name label outside the orbit (away from center)
          const dx = p.x - cx, dy = p.y - cy;
          const len = Math.hypot(dx, dy) || 1;
          const lx = p.x + (dx / len) * 42;
          const ly = p.y + (dy / len) * 42;
          return (
            <g key={s.id}
               onMouseEnter={() => setHover(s.id)}
               onMouseLeave={() => setHover(null)}
               style={{ cursor: 'pointer' }}
            >
              <circle cx={p.x} cy={p.y} r={isHover ? 28 : 25}
                      fill="var(--panel)"
                      stroke={isHover ? accent : 'var(--border-2)'}
                      strokeWidth={isHover ? 2 : 1.2}
              />
              <text x={p.x} y={p.y + 5} textAnchor="middle"
                    fill={isHover ? accent : 'var(--text)'}
                    fontSize="15" fontFamily="var(--mono)" fontWeight="700"
                    style={{pointerEvents:'none'}}>
                {s.short}
              </text>
              <text x={lx} y={ly + 4} textAnchor="middle"
                    fill={isHover ? 'var(--text)' : 'var(--text-dim)'}
                    fontSize="11" fontFamily="var(--mono)" fontWeight="500"
                    style={{pointerEvents:'none', textTransform:'lowercase'}}>
                {s.name.split(' / ')[0].split(' · ')[0]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

window.Flywheel = Flywheel;
window.STACK = STACK;
