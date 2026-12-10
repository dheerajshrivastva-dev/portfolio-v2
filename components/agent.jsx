/* eslint-disable */
/* global React */

const { useState, useEffect, useRef } = React;

/* ─────────────────────────────────────────────────────────────────────
   AI Agent character — wanders to corners, comments per section
   ─────────────────────────────────────────────────────────────────── */

const AGENT_LINES = {
  hero:    ["booting dheeraj.exe…", "scroll. let me show you.", "hi. i'm the agent. he built me."],
  feature: ["d-auth: solved auth, moved on.", "`npm i d-auth` — try it.", "passport + oauth + rbac, packaged."],
  flywheel:["these spin in my head simultaneously.", "drag the wheel. seriously, drag it.", "this is the stack he reaches for."],
  projects:["each box is shipped. not slideware.", "see the wires? d-auth feeds them.", "production. real users. live."],
  timeline:["4.5y of compound interest.", "from intern to full-stack. linear.", "the company kept him. clue."],
  npm:     ["one package. published. maintained.", "open source > closed bragging."],
  now:     ["busy.exe is running.", "currently shipping. ping later.", "next.js 14 migration — in flight."],
  contact: ["you reached EOF.", "he checks email. mostly.", "tell him you saw the agent."]
};

function AIAgent({ section }) {
  const [lineIdx, setLineIdx] = useState(0);
  const [shown, setShown] = useState(true);
  const [pos, setPos] = useState({ corner: 'br' });
  const [clicks, setClicks] = useState(0);

  // rotate line every ~6s within current section
  useEffect(() => {
    setLineIdx(0);
    setShown(true);
    const t = setInterval(() => {
      setShown(false);
      setTimeout(() => {
        setLineIdx((i) => (i + 1) % (AGENT_LINES[section] || ['…']).length);
        setShown(true);
      }, 250);
    }, 6500);
    return () => clearInterval(t);
  }, [section]);

  // pick corner per section so it feels alive
  useEffect(() => {
    const corners = {
      hero: 'br', feature: 'br', flywheel: 'tr',
      projects: 'br', timeline: 'br', npm: 'tr', now: 'br', contact: 'br'
    };
    setPos({ corner: corners[section] || 'br' });
  }, [section]);

  const lines = AGENT_LINES[section] || AGENT_LINES.hero;
  const text = clicks > 0 && clicks % 5 === 0
    ? "ok ok stop poking me."
    : (lines[lineIdx] || '…');

  const style = {
    br: { right: 24, bottom: 24 },
    tr: { right: 24, top: 92 },
    bl: { left: 24, bottom: 24 },
    tl: { left: 24, top: 92 }
  }[pos.corner];

  return (
    <div className="agent" style={style}>
      <div className="agent-label">agent.v0</div>
      {shown && <div className="agent-bubble">{text}</div>}
      <div
        className="agent-body"
        onClick={() => {
          setClicks(c => c + 1);
          setShown(true);
        }}
        title="poke me"
      >
        <div className="agent-eyes">
          <div className="agent-eye l" />
          <div className="agent-eye r" />
        </div>
        <div className="agent-mouth" />
      </div>
    </div>
  );
}

window.AIAgent = AIAgent;
