import type { CSSProperties, ReactNode } from 'react'
import type { ArtKind } from '@/data/content'

/*
  Drawn UI illustrations for project previews (not screenshots).
  Every scene is distinct; colours come from the theme tokens plus one hue per project,
  so they follow light/dark mode.
*/

type Palette = {
  a: string // accent
  soft: string // accent tint
  tint: string // scene background
  card: string
  muted: string
  line: string
  text: string
  text2: string
}

function palette(hue: number): Palette {
  const a = `oklch(0.64 0.16 ${hue})`
  return {
    a,
    soft: `color-mix(in oklch, ${a} 22%, var(--card))`,
    tint: `color-mix(in oklch, ${a} 12%, var(--background))`,
    card: 'var(--card)',
    muted: 'var(--muted)',
    line: 'var(--border)',
    text: 'color-mix(in oklch, var(--muted-foreground) 55%, transparent)',
    text2: 'color-mix(in oklch, var(--muted-foreground) 28%, transparent)',
  }
}

const f = (fill: string, extra?: CSSProperties): CSSProperties => ({ fill, ...extra })

function Line({ x, y, w, c, h = 4 }: { x: number; y: number; w: number; c: string; h?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} style={f(c)} />
}

function Browser({ p, children, dark }: { p: Palette; children: ReactNode; dark?: boolean }) {
  return (
    <>
      <rect x="16" y="14" width="288" height="172" rx="8" style={f(dark ? '#111318' : p.card, { stroke: p.line })} />
      <circle cx="27" cy="22" r="2.2" style={f('#ef6b6b')} />
      <circle cx="35" cy="22" r="2.2" style={f('#f2c14e')} />
      <circle cx="43" cy="22" r="2.2" style={f('#5fc77a')} />
      <rect x="110" y="18" width="100" height="8" rx="4" style={f(dark ? '#1d2027' : p.muted)} />
      <line x1="16" y1="30" x2="304" y2="30" style={{ stroke: dark ? '#23262e' : p.line }} />
      {children}
    </>
  )
}

function Phone({ p, children }: { p: Palette; children: ReactNode }) {
  return (
    <>
      <rect x="116" y="8" width="88" height="184" rx="14" style={f(p.card, { stroke: p.line, strokeWidth: 1.5 })} />
      <rect x="148" y="13" width="24" height="5" rx="2.5" style={f(p.muted)} />
      {children}
    </>
  )
}

function Float({ x, y, w, h, p, children }: { x: number; y: number; w: number; h: number; p: Palette; children?: ReactNode }) {
  return (
    <g>
      <rect x={x + 1.5} y={y + 2.5} width={w} height={h} rx="7" style={f('rgb(0 0 0 / 0.06)')} />
      <rect x={x} y={y} width={w} height={h} rx="7" style={f(p.card, { stroke: p.line })} />
      {children}
    </g>
  )
}

function Check({ cx, cy, p }: { cx: number; cy: number; p: Palette }) {
  return (
    <>
      <circle cx={cx} cy={cy} r="6" style={f(p.a)} />
      <path d={`M${cx - 3} ${cy} l2 2 l4 -4`} style={{ fill: 'none', stroke: 'white', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }} />
    </>
  )
}

function Sidebar({ p, active = 1, dark }: { p: Palette; active?: number; dark?: boolean }) {
  return (
    <>
      <rect x="16.5" y="30.5" width="54" height="155" style={f(dark ? '#15171c' : p.muted)} />
      <rect x="24" y="38" width="10" height="10" rx="3" style={f(p.a)} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          {i === active && <rect x="21" y={56 + i * 16} width="44" height="12" rx="3" style={f(p.soft)} />}
          <Line x={26} y={60 + i * 16} w={i === active ? 30 : 26} c={i === active ? p.a : p.text2} />
        </g>
      ))}
    </>
  )
}

const scenes: Record<ArtKind, (p: Palette) => ReactNode> = {
  /* ── BookMyDay ─────────────────────────────────────────── */
  'bmd-home': (p) => (
    <>
      <Float x={34} y={54} w={70} h={36} p={p}>
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${46 + i * 10} 64 l1.8 3.6 4 .6 -2.9 2.8 .7 4 -3.6 -1.9 -3.6 1.9 .7 -4 -2.9 -2.8 4 -.6z`} style={f(i < 4 ? p.a : p.text2)} />
        ))}
        <Line x={42} y={80} w={46} c={p.text} />
      </Float>
      <Float x={214} y={118} w={74} h={30} p={p}>
        <Check cx={228} cy={133} p={p} />
        <Line x={240} y={127} w={38} c={p.text} />
        <Line x={240} y={135} w={26} c={p.text2} />
      </Float>
      <Phone p={p}>
        <Line x={124} y={27} w={36} c={p.text} />
        <circle cx="192" cy="29" r="5" style={f(p.soft)} />
        <rect x="124" y="38" width="72" height="11" rx="5.5" style={f(p.muted)} />
        <circle cx="131" cy="43.5" r="2.5" style={{ fill: 'none', stroke: p.text, strokeWidth: 1.2 }} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <circle cx={133 + i * 18} cy={62} r="7" style={f(p.soft)} />
            <circle cx={133 + i * 18} cy={62} r="2.5" style={f(p.a)} />
            <Line x={128 + i * 18} y={72} w={10} h={3} c={p.text2} />
          </g>
        ))}
        <rect x="124" y="80" width="72" height="40" rx="7" style={f(p.a)} />
        <circle cx="178" cy="94" r="7" style={f('rgb(255 255 255 / 0.55)')} />
        <circle cx="188" cy="100" r="5" style={f('rgb(255 255 255 / 0.35)')} />
        <circle cx="170" cy="104" r="4" style={f('rgb(255 255 255 / 0.4)')} />
        <path d="M178 101 q-1 8 2 14 M188 105 q0 6 -3 10" style={{ fill: 'none', stroke: 'rgb(255 255 255 / 0.6)', strokeWidth: 0.8 }} />
        <Line x={130} y={98} w={30} c="rgb(255 255 255 / 0.9)" />
        <Line x={130} y={106} w={20} c="rgb(255 255 255 / 0.6)" />
        {[0, 1].map((i) => (
          <g key={i}>
            <rect x={124 + i * 38} y={126} width="34" height="36" rx="6" style={f(p.muted)} />
            <rect x={124 + i * 38} y={126} width="34" height="20" rx="6" style={f(p.soft)} />
            <Line x={128 + i * 38} y={151} w={22} h={3} c={p.text} />
            <Line x={128 + i * 38} y={157} w={14} h={3} c={p.a} />
          </g>
        ))}
        <line x1="117" y1="170" x2="203" y2="170" style={{ stroke: p.line }} />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={133 + i * 18} cy={180} r="3" style={f(i === 0 ? p.a : p.text2)} />
        ))}
      </Phone>
    </>
  ),
  'bmd-booking': (p) => (
    <>
      <Float x={30} y={70} w={74} h={34} p={p}>
        <circle cx="46" cy="87" r="8" style={{ fill: 'none', stroke: p.a, strokeWidth: 1.6 }} />
        <path d="M46 82 v5 l3 2" style={{ fill: 'none', stroke: p.a, strokeWidth: 1.4, strokeLinecap: 'round' }} />
        <Line x={60} y={81} w={36} c={p.text} />
        <Line x={60} y={89} w={24} c={p.text2} />
      </Float>
      <Float x={216} y={44} w={72} h={30} p={p}>
        <Check cx={230} cy={59} p={p} />
        <Line x={242} y={53} w={36} c={p.text} />
        <Line x={242} y={61} w={22} c={p.a} />
      </Float>
      <Phone p={p}>
        <Line x={124} y={27} w={30} c={p.text} />
        <Line x={124} y={36} w={44} h={5} c={p.text} />
        {Array.from({ length: 35 }, (_, i) => {
          const c = i % 7, r = Math.floor(i / 7)
          const sel = i === 17
          const off = i < 3 || i === 9 || i === 24
          return (
            <rect key={i} x={124 + c * 10.4} y={48 + r * 9.5} width="8" height="7.5" rx="2"
              style={f(sel ? p.a : off ? p.text2 : p.muted, { opacity: off ? 0.5 : 1 })} />
          )
        })}
        <Line x={124} y={102} w={26} c={p.text} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const sel = i === 4
          return (
            <rect key={i} x={124 + (i % 3) * 24.5} y={110 + Math.floor(i / 3) * 13} width="22" height="10" rx="5"
              style={f(sel ? p.a : p.card, { stroke: sel ? p.a : p.line })} />
          )
        })}
        <rect x="124" y="140" width="72" height="14" rx="4" style={f(p.muted)} />
        <Line x={128} y={145} w={28} c={p.text2} />
        <Line x={178} y={145} w={14} c={p.text} />
        <rect x="124" y="162" width="72" height="14" rx="7" style={f(p.a)} />
        <Line x={146} y={167} w={28} c="rgb(255 255 255 / 0.85)" />
      </Phone>
    </>
  ),
  'bmd-admin': (p) => (
    <Browser p={p}>
      <Sidebar p={p} active={0} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={80 + i * 74} y={38} width="66" height="34" rx="5" style={f(p.card, { stroke: p.line })} />
          <Line x={86 + i * 74} y={44} w={26} h={3} c={p.text2} />
          <Line x={86 + i * 74} y={52} w={20} h={6} c={p.text} />
          <polyline points={`${110 + i * 74},${66} ${116 + i * 74},${61} ${122 + i * 74},${64} ${128 + i * 74},${56} ${136 + i * 74},${58}`}
            style={{ fill: 'none', stroke: p.a, strokeWidth: 1.4 }} />
        </g>
      ))}
      <rect x="80" y="80" width="140" height="70" rx="5" style={f(p.card, { stroke: p.line })} />
      {[30, 44, 26, 52, 40, 58, 36, 48].map((h, i) => (
        <rect key={i} x={90 + i * 16} y={142 - h} width="9" height={h} rx="2" style={f(i === 5 ? p.a : p.soft)} />
      ))}
      <rect x="228" y="80" width="66" height="70" rx="5" style={f(p.card, { stroke: p.line })} />
      <circle cx="261" cy="113" r="18" style={{ fill: 'none', stroke: p.muted, strokeWidth: 7 }} />
      <circle cx="261" cy="113" r="18" transform="rotate(-90 261 113)"
        style={{ fill: 'none', stroke: p.a, strokeWidth: 7, strokeDasharray: '80 113' }} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Line x={80} y={160 + i * 8} w={60} h={3} c={p.text2} />
          <Line x={170} y={160 + i * 8} w={30} h={3} c={p.text2} />
          <rect x={256} y={159 + i * 8} width="22" height="5" rx="2.5" style={f(i === 1 ? p.soft : p.muted)} />
        </g>
      ))}
    </Browser>
  ),
  'bmd-planner': (p) => (
    <>
      <Float x={36} y={46} w={66} h={30} p={p}>
        <path d="M52 52 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" style={f(p.a)} />
        <Line x={64} y={57} w={30} c={p.text} />
        <Line x={64} y={64} w={20} c={p.text2} />
      </Float>
      <Float x={214} y={128} w={76} h={34} p={p}>
        <Line x={222} y={136} w={30} h={3} c={p.text2} />
        <rect x="222" y="144" width="60" height="6" rx="3" style={f(p.muted)} />
        <rect x="222" y="144" width="44" height="6" rx="3" style={f(p.a)} />
        <line x1="270" y1="141" x2="270" y2="153" style={{ stroke: p.text, strokeDasharray: '2 2' }} />
      </Float>
      <Phone p={p}>
        <rect x="124" y="26" width="52" height="16" rx="6" style={f(p.muted)} />
        <Line x={129} y={30} w={40} h={3} c={p.text} />
        <Line x={129} y={36} w={28} h={3} c={p.text2} />
        <rect x="150" y="48" width="46" height="12" rx="6" style={f(p.a)} />
        <Line x={156} y={52} w={32} h={3} c="rgb(255 255 255 / 0.85)" />
        <rect x="124" y="66" width="60" height="16" rx="6" style={f(p.muted)} />
        <Line x={129} y={70} w={48} h={3} c={p.text} />
        <Line x={129} y={76} w={30} h={3} c={p.text2} />
        {[0, 1].map((i) => (
          <g key={i}>
            <rect x={124 + i * 38} y={90} width="34" height="48" rx="6" style={f(p.card, { stroke: p.line })} />
            <rect x={126 + i * 38} y={92} width="30" height="22" rx="4" style={f(p.soft)} />
            <circle cx={141 + i * 38} cy={103} r="5" style={f(p.a, { opacity: 0.6 })} />
            <Line x={128 + i * 38} y={119} w={22} h={3} c={p.text} />
            <Line x={128 + i * 38} y={126} w={14} h={3} c={p.a} />
          </g>
        ))}
        <rect x="124" y="146" width="72" height="6" rx="3" style={f(p.muted)} />
        <rect x="124" y="146" width="50" height="6" rx="3" style={f(p.a)} />
        <line x1="182" y1="143" x2="182" y2="155" style={{ stroke: p.text, strokeDasharray: '2 2' }} />
        <rect x="124" y="164" width="72" height="14" rx="7" style={f(p.muted)} />
        <circle cx="189" cy="171" r="4.5" style={f(p.a)} />
      </Phone>
    </>
  ),

  /* ── Bevarc ────────────────────────────────────────────── */
  'landing-light': (p) => (
    <Browser p={p}>
      <Line x={28} y={38} w={30} h={5} c={p.text} />
      {[0, 1, 2, 3].map((i) => <Line key={i} x={150 + i * 26} y={39} w={18} h={3} c={p.text2} />)}
      <Line x={28} y={62} w={120} h={9} c={p.text} />
      <Line x={28} y={76} w={96} h={9} c={p.text} />
      <Line x={28} y={94} w={116} h={3.5} c={p.text2} />
      <Line x={28} y={101} w={100} h={3.5} c={p.text2} />
      <rect x="28" y="114" width="48" height="14" rx="4" style={f(p.a)} />
      <rect x="82" y="114" width="44" height="14" rx="4" style={f(p.card, { stroke: p.line })} />
      <circle cx="268" cy="58" r="12" style={f(p.a, { opacity: 0.85 })} />
      <rect x="176" y="72" width="44" height="104" rx="2" style={f(p.soft)} />
      <rect x="224" y="98" width="62" height="78" rx="2" style={f(p.muted, { stroke: p.line })} />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={182 + (i % 3) * 12} y={80 + Math.floor(i / 3) * 22} width="8" height="12" rx="1" style={f(p.card)} />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={231 + (i % 4) * 13} y={106 + Math.floor(i / 4) * 28} width="9" height="18" rx="1" style={f(p.soft)} />
      ))}
      <line x1="160" y1="176.5" x2="300" y2="176.5" style={{ stroke: p.text2 }} />
    </Browser>
  ),
  'landing-dark': (p) => (
    <Browser p={p} dark>
      <rect x="16.5" y="30.5" width="287" height="155" rx="0" style={f('#111318')} />
      <Line x={28} y={38} w={30} h={5} c="#c9ccd4" />
      {[0, 1, 2, 3].map((i) => <Line key={i} x={150 + i * 26} y={39} w={18} h={3} c="#5b606b" />)}
      <circle cx="270" cy="56" r="10" style={f('#e8e6da')} />
      <circle cx="275" cy="52" r="9" style={f('#111318')} />
      {[[200, 50], [228, 64], [180, 44], [292, 78]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1" style={f('#9aa0ab')} />)}
      <Line x={28} y={62} w={120} h={9} c="#e6e8ee" />
      <Line x={28} y={76} w={96} h={9} c="#e6e8ee" />
      <Line x={28} y={94} w={116} h={3.5} c="#5b606b" />
      <Line x={28} y={101} w={100} h={3.5} c="#5b606b" />
      <rect x="28" y="114" width="48" height="14" rx="4" style={f(p.a)} />
      <rect x="82" y="114" width="44" height="14" rx="4" style={f('none', { stroke: '#3a3e47' })} />
      <rect x="176" y="72" width="44" height="104" rx="2" style={f('#1c1f26')} />
      <rect x="224" y="98" width="62" height="78" rx="2" style={f('#181b21', { stroke: '#2a2e36' })} />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={182 + (i % 3) * 12} y={80 + Math.floor(i / 3) * 22} width="8" height="12" rx="1"
          style={f(i % 4 === 1 ? '#2a2e36' : p.a, { opacity: i % 4 === 1 ? 1 : 0.8 })} />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={231 + (i % 4) * 13} y={106 + Math.floor(i / 4) * 28} width="9" height="18" rx="1"
          style={f(i % 3 === 0 ? '#2a2e36' : p.a, { opacity: 0.65 })} />
      ))}
    </Browser>
  ),
  cms: (p) => (
    <Browser p={p}>
      <Sidebar p={p} active={2} />
      <Line x={80} y={40} w={70} h={6} c={p.text} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Line x={80} y={56 + i * 26} w={34} h={3} c={p.text2} />
          <rect x="80" y={62 + i * 26} width="130" height="13" rx="3" style={f(p.card, { stroke: i === 1 ? p.a : p.line })} />
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => {
        const on = i !== 2
        return (
          <g key={i}>
            <Line x={80} y={142 + i * 11} w={60} h={3.5} c={p.text} />
            <rect x="190" y={139 + i * 11} width="18" height="9" rx="4.5" style={f(on ? p.a : p.muted)} />
            <circle cx={on ? 203.5 : 194.5} cy={143.5 + i * 11} r="3.2" style={f('white')} />
          </g>
        )
      })}
      <rect x="222" y="40" width="72" height="88" rx="6" style={f(p.card, { stroke: p.line })} />
      <circle cx="258" cy="76" r="22" style={{ fill: 'none', stroke: p.muted, strokeWidth: 7 }} />
      <circle cx="258" cy="76" r="22" transform="rotate(-90 258 76)"
        style={{ fill: 'none', stroke: p.a, strokeWidth: 7, strokeDasharray: `${0.85 * 138} 138`, strokeLinecap: 'round' }} />
      <Line x={248} y={74} w={20} h={5} c={p.text} />
      <Line x={236} y={110} w={44} h={3} c={p.text2} />
      <rect x="222" y="138" width="72" height="16" rx="5" style={f(p.a)} />
    </Browser>
  ),

  /* ── Enterprise MDM ────────────────────────────────────── */
  device: (p) => (
    <>
      <Float x={30} y={48} w={74} h={32} p={p}>
        <path d="M46 56 a6 6 0 0 1 6 6 v4 l2 3 h-16 l2 -3 v-4 a6 6 0 0 1 6 -6z" style={f(p.a)} />
        <Line x={60} y={59} w={34} c={p.text} />
        <Line x={60} y={67} w={22} c={p.text2} />
      </Float>
      <Float x={216} y={120} w={72} h={32} p={p}>
        <rect x="226" y="132" width="12" height="10" rx="2" style={f(p.a)} />
        <path d="M228.5 132 v-3 a3.5 3.5 0 0 1 7 0 v3" style={{ fill: 'none', stroke: p.a, strokeWidth: 1.6 }} />
        <Line x={246} y={130} w={34} c={p.text} />
        <Line x={246} y={138} w={22} c={p.text2} />
      </Float>
      <Phone p={p}>
        <path d="M160 32 l18 7 v13 c0 12 -8 19 -18 23 c-10 -4 -18 -11 -18 -23 v-13z" style={f(p.soft, { stroke: p.a, strokeWidth: 1.5 })} />
        <path d="M152 52 l6 6 11 -12" style={{ fill: 'none', stroke: p.a, strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' }} />
        <rect x="140" y="82" width="40" height="9" rx="4.5" style={f(p.soft)} />
        <Line x={147} y={85} w={26} h={3} c={p.a} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x="124" y={98 + i * 17} width="72" height="14" rx="4" style={f(p.muted)} />
            <circle cx="131" cy={105 + i * 17} r="2.5" style={f(i === 2 ? '#f2a33a' : p.a)} />
            <Line x={137} y={103.5 + i * 17} w={34} h={3} c={p.text} />
            <rect x="180" y={101.5 + i * 17} width="12" height="7" rx="3.5" style={f(i === 3 ? p.text2 : p.a)} />
            <circle cx={i === 3 ? 183.5 : 188.5} cy={105 + i * 17} r="2.3" style={f('white')} />
          </g>
        ))}
        <rect x="124" y="170" width="72" height="12" rx="6" style={f(p.a)} />
      </Phone>
    </>
  ),
  fleet: (p) => (
    <Browser p={p}>
      <Sidebar p={p} active={1} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={80 + i * 54} y={38} width="48" height="30" rx="5" style={f(p.card, { stroke: p.line })} />
          <Line x={86 + i * 54} y={44} w={22} h={3} c={p.text2} />
          <Line x={86 + i * 54} y={53} w={16 + (i % 2) * 8} h={7} c={i === 3 ? '#e36b6b' : p.text} />
        </g>
      ))}
      {Array.from({ length: 6 }, (_, i) => {
        const bad = i === 3
        return (
          <g key={i}>
            <rect x="80" y={76 + i * 18} width="214" height="15" rx="3" style={f(i % 2 ? p.card : p.muted)} />
            <rect x="85" y={79 + i * 18} width="6" height="9" rx="1.5" style={{ fill: 'none', stroke: p.text, strokeWidth: 1.1 }} />
            <Line x={98} y={81.5 + i * 18} w={50} h={3.5} c={p.text} />
            <circle cx="170" cy={83.5 + i * 18} r="2.8" style={f(bad ? '#e36b6b' : p.a)} />
            <rect x="200" y={81.5 + i * 18} width="60" height="4" rx="2" style={f(p.line)} />
            <rect x="200" y={81.5 + i * 18} width={bad ? 14 : 30 + i * 5} height="4" rx="2" style={f(bad ? '#e36b6b' : p.a)} />
            <Line x={270} y={81.5 + i * 18} w={18} h={3.5} c={p.text2} />
          </g>
        )
      })}
    </Browser>
  ),

  /* ── Health & wellness ─────────────────────────────────── */
  wellness: (p) => (
    <>
      <Float x={32} y={60} w={72} h={34} p={p}>
        <path d="M48 85 l-7 -7 a4 4 0 0 1 7 -5 a4 4 0 0 1 7 5z" style={f('#e36b6b')} />
        <polyline points="60,80 66,80 69,72 73,86 76,78 94,78" style={{ fill: 'none', stroke: '#e36b6b', strokeWidth: 1.4 }} />
      </Float>
      <Float x={216} y={112} w={70} h={34} p={p}>
        <path d="M230 120 c4 6 6 9 6 12 a6 6 0 0 1 -12 0 c0 -3 2 -6 6 -12z" style={f(p.a)} />
        <Line x={244} y={124} w={34} c={p.text} />
        <Line x={244} y={132} w={20} c={p.text2} />
      </Float>
      <Phone p={p}>
        <Line x={124} y={27} w={40} c={p.text} />
        <circle cx="160" cy="68" r="24" style={{ fill: 'none', stroke: p.muted, strokeWidth: 8 }} />
        <circle cx="160" cy="68" r="24" transform="rotate(-90 160 68)"
          style={{ fill: 'none', stroke: p.a, strokeWidth: 8, strokeDasharray: `${0.7 * 151} 151`, strokeLinecap: 'round' }} />
        <Line x={150} y={64} w={20} h={5} c={p.text} />
        <Line x={153} y={72} w={14} h={3} c={p.text2} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={124 + i * 25} y={102} width="22" height="34" rx="5" style={f(p.muted)} />
            <rect x={130 + i * 25} y={126 - (i + 1) * 5} width="10" height={(i + 1) * 5 + 4} rx="2" style={f(i === 1 ? p.a : p.soft)} />
            <Line x={128 + i * 25} y={106} w={12} h={3} c={p.text2} />
          </g>
        ))}
        <Line x={124} y={146} w={30} h={3.5} c={p.text} />
        {Array.from({ length: 7 }, (_, i) => (
          <circle key={i} cx={130 + i * 10} cy={160} r="3.5" style={f(i < 5 ? p.a : p.muted)} />
        ))}
        <rect x="124" y="170" width="72" height="12" rx="6" style={f(p.soft)} />
      </Phone>
    </>
  ),
  clinician: (p) => (
    <Browser p={p}>
      <rect x="16.5" y="30.5" width="80" height="155" style={f(p.muted)} />
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          {i === 0 && <rect x="20" y={36} width="72" height="20" rx="4" style={f(p.soft)} />}
          <circle cx="30" cy={46 + i * 22} r="5.5" style={f(p.card, { stroke: p.line })} />
          <Line x={40} y={42 + i * 22} w={36} h={3.5} c={p.text} />
          <Line x={40} y={49 + i * 22} w={24} h={3} c={p.text2} />
        </g>
      ))}
      <Line x={106} y={40} w={60} h={6} c={p.text} />
      <rect x="106" y="52" width="188" height="80" rx="5" style={f(p.card, { stroke: p.line })} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1="112" x2="288" y1={64 + i * 18} y2={64 + i * 18} style={{ stroke: p.line, strokeDasharray: '2 3' }} />)}
      <path d="M112 112 L136 100 L160 106 L184 84 L208 92 L232 72 L256 80 L288 66 L288 126 L112 126 Z" style={f(p.soft)} />
      <polyline points="112,112 136,100 160,106 184,84 208,92 232,72 256,80 288,66" style={{ fill: 'none', stroke: p.a, strokeWidth: 1.8 }} />
      <circle cx="232" cy="72" r="3" style={f(p.a, { stroke: 'var(--card)', strokeWidth: 1.5 })} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={106 + i * 64} y={140} width="58" height="38" rx="5" style={f(p.card, { stroke: p.line })} />
          <Line x={112 + i * 64} y={147} w={26} h={3} c={p.text2} />
          <Line x={112 + i * 64} y={156} w={20} h={7} c={p.text} />
          <rect x={112 + i * 64} y={168} width="46" height="4" rx="2" style={f(p.line)} />
          <rect x={112 + i * 64} y={168} width={18 + i * 10} height="4" rx="2" style={f(p.a)} />
        </g>
      ))}
    </Browser>
  ),
}

export function Illustration({ kind, hue, label, className }: {
  kind: ArtKind
  hue: number
  label: string
  className?: string
}) {
  const p = palette(hue)
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label={`Illustration: ${label}`} className={className}>
      <rect width="320" height="200" style={f(p.tint)} />
      <circle cx="292" cy="22" r="40" style={f(p.a, { opacity: 0.07 })} />
      <circle cx="18" cy="186" r="34" style={f(p.a, { opacity: 0.06 })} />
      {scenes[kind](p)}
    </svg>
  )
}
