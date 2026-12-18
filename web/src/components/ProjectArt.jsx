import { useReducedMotion } from "framer-motion";

// Generative, animated SVG covers for projects without screenshots.
// Colours come from CSS custom properties so they follow the theme.

function gearPath(cx, cy, teeth, ro, ri) {
  const step = (Math.PI * 2) / teeth;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts = [
      [ri, a], [ro, a + step * 0.15], [ro, a + step * 0.45], [ri, a + step * 0.6],
    ];
    pts.forEach(([r, t], k) => {
      const x = (cx + r * Math.cos(t)).toFixed(1), y = (cy + r * Math.sin(t)).toFixed(1);
      d += `${i === 0 && k === 0 ? "M" : "L"}${x} ${y} `;
    });
  }
  return d + "Z";
}

function Escape() {
  const v = [];
  for (let i = -12; i <= 12; i++) v.push(<line key={`v${i}`} x1={200 + i * 12} y1="150" x2={200 + i * 70} y2="240" />);
  const hz = [154, 160, 168, 179, 193, 211, 236].map((y) => <line key={`h${y}`} x1="0" y1={y} x2="400" y2={y} />);
  const city = "M0 150 V132 H18 V118 H34 V138 H52 V110 H64 V126 H86 V104 H96 V96 H104 V122 H130 V136 H150 V116 H172 V130 H196 V112 H214 V138 H232 V120 H252 V100 H262 V128 H284 V134 H300 V114 H318 V140 H340 V122 H362 V130 H380 V112 H400 V150 Z";
  return (
    <>
      <defs>
        <linearGradient id="ez-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--art-bg)" />
          <stop offset="1" stopColor="color-mix(in srgb, #E3172B 30%, var(--art-bg))" />
        </linearGradient>
        <radialGradient id="ez-sweep" cx="0" cy="0" r="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity=".55" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="240" fill="url(#ez-sky)" />
      <path d={city} className="a-fill-ink" />
      <g className="a-grid">{v}{hz}</g>
      <g transform="translate(318 66)">
        <circle r="46" className="a-ring" />
        <circle r="30" className="a-ring faint" />
        <circle r="14" className="a-ring faint" />
        <line x1="-46" y1="0" x2="46" y2="0" className="a-ring faint" />
        <line x1="0" y1="-46" x2="0" y2="46" className="a-ring faint" />
        <g className="spin-slow"><path d="M0 0 L46 0 A46 46 0 0 0 32.5 -32.5 Z" fill="url(#ez-sweep)" /></g>
        <circle cx="18" cy="-22" r="3" className="a-red blink" />
        <circle cx="-26" cy="10" r="3" className="a-red blink d2" />
        <circle cx="8" cy="30" r="2.5" className="a-accent blink d3" />
      </g>
      <g transform="translate(150 112)" className="a-cross">
        <circle r="16" /><line x1="-26" y1="0" x2="-8" y2="0" /><line x1="8" y1="0" x2="26" y2="0" />
        <line x1="0" y1="-26" x2="0" y2="-8" /><line x1="0" y1="8" x2="0" y2="26" />
      </g>
      <text x="16" y="74" className="a-label">EXTRACT ▸ ZONA SUR</text>
      <text x="16" y="88" className="a-label dim">EVENTBUS · AI · LOOT</text>
    </>
  );
}

function Cumbre() {
  const qr = [];
  const bits = [1,1,1,0,1,0,1,1,1, 1,0,1,0,0,1,1,0,1, 1,1,1,1,0,0,1,1,1, 0,0,1,0,1,1,0,1,0, 1,0,0,1,1,0,1,0,1, 0,1,1,0,1,0,0,1,1, 1,1,1,0,0,1,1,0,0, 1,0,1,1,0,1,0,1,1, 1,1,1,0,1,0,1,1,0];
  bits.forEach((b, i) => b && qr.push(<rect key={i} x={(i % 9) * 5} y={Math.floor(i / 9) * 5} width="4.4" height="4.4" />));
  return (
    <>
      <rect width="400" height="240" className="a-bg" />
      <circle cx="96" cy="70" r="26" className="a-sun" />
      <path d="M0 240 L0 170 L60 120 L110 150 L170 78 L230 140 L280 110 L340 160 L400 130 L400 240 Z" className="a-mtn m3" />
      <path d="M0 240 L0 190 L80 140 L140 175 L200 120 L260 170 L330 150 L400 185 L400 240 Z" className="a-mtn m2" />
      <path d="M0 240 L0 214 L90 186 L160 205 L240 180 L320 200 L400 190 L400 240 Z" className="a-mtn m1" />
      <path d="M40 232 C 90 220, 110 200, 130 188 S 160 150, 170 120 S 172 90, 170 78" className="a-trail" />
      <circle cx="170" cy="78" r="4" className="a-red" />
      <g transform="translate(262 34)" className="float">
        <rect width="112" height="132" rx="10" className="a-card" />
        <rect x="12" y="14" width="60" height="6" rx="3" className="a-accent" />
        <rect x="12" y="26" width="86" height="4" rx="2" className="a-line" />
        <rect x="12" y="35" width="70" height="4" rx="2" className="a-line" />
        <g transform="translate(12 52)" className="a-qr">{qr}</g>
        <g transform="translate(84 104)">
          <circle r="16" className="a-accent" />
          <path d="M-7 0 L-2 5 L8 -6" className="a-check" />
        </g>
      </g>
    </>
  );
}

function Balancin() {
  return (
    <>
      <rect width="400" height="240" className="a-bg" />
      <g className="a-blueprint">
        {Array.from({ length: 21 }, (_, i) => <line key={`a${i}`} x1={i * 20} y1="0" x2={i * 20} y2="240" />)}
        {Array.from({ length: 13 }, (_, i) => <line key={`b${i}`} x1="0" y1={i * 20} x2="400" y2={i * 20} />)}
      </g>
      <g className="spin" style={{ transformOrigin: "290px 118px" }}>
        <path d={gearPath(290, 118, 14, 74, 60)} className="a-gear" />
        <circle cx="290" cy="118" r="30" className="a-gear-hole" />
        <circle cx="290" cy="118" r="10" className="a-accent" />
      </g>
      <g className="spin-rev" style={{ transformOrigin: "190px 196px" }}>
        <path d={gearPath(190, 196, 9, 40, 30)} className="a-gear alt" />
        <circle cx="190" cy="196" r="12" className="a-gear-hole" />
      </g>
      <g transform="translate(22 26)">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${i * 52})`} className={`slide d${i + 1}`}>
            <rect width="132" height="42" rx="8" className="a-card" />
            <rect x="8" y="8" width="26" height="26" rx="5" className={i === 0 ? "a-red" : "a-accent"} opacity={i === 0 ? 1 : 0.7} />
            <rect x="42" y="12" width="70" height="5" rx="2.5" className="a-line strong" />
            <rect x="42" y="23" width="50" height="4" rx="2" className="a-line" />
          </g>
        ))}
      </g>
      <text x="22" y="226" className="a-label">TENAZ · CRUD · INBOX</text>
    </>
  );
}

const NODES = [[30,60],[90,30],[150,70],[70,120],[130,150],[200,40],[220,120],[280,70],[300,160],[190,200],[350,40],[370,120],[250,215],[60,200],[340,210]];
const EDGES = [[0,1],[1,2],[0,3],[3,2],[3,4],[2,5],[2,6],[5,7],[6,7],[4,6],[6,8],[4,9],[9,8],[7,10],[7,11],[10,11],[8,11],[8,12],[9,12],[3,13],[13,9],[12,14],[11,14],[1,5]];
const PATH = [0, 3, 4, 6, 7, 11, 14];

function Racing({ reduced }) {
  const d = PATH.map((n, i) => `${i ? "L" : "M"}${NODES[n][0]} ${NODES[n][1]}`).join(" ");
  return (
    <>
      <rect width="400" height="240" className="a-bg" />
      <g className="a-edges">
        {EDGES.map(([a, b], i) => <line key={i} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} />)}
      </g>
      <path d={d} className="a-path" />
      {NODES.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={PATH.includes(i) ? 6 : 4.5}
          className={i === 0 ? "a-accent" : i === 14 ? "a-red" : PATH.includes(i) ? "a-node on" : "a-node"} />
      ))}
      <g transform={reduced ? `translate(${NODES[6][0]} ${NODES[6][1]})` : undefined}>
        <circle r="7" className="a-car" />
        <circle r="14" className="a-car-halo" />
        {!reduced && <animateMotion dur="5s" repeatCount="indefinite" path={d} />}
      </g>
      <text x="16" y="226" className="a-label">A* · f(n) = g(n) + h(n)</text>
    </>
  );
}

function Kiwi() {
  const fruits = [[80, 92, 34, "0.97"], [196, 120, 42, "0.94"], [310, 84, 30, "0.91"], [300, 180, 26, "0.62"], [110, 188, 24, "0.88"]];
  return (
    <>
      <rect width="400" height="240" className="a-bg" />
      <g className="a-blueprint">
        {Array.from({ length: 11 }, (_, i) => <line key={`a${i}`} x1={i * 40} y1="0" x2={i * 40} y2="240" />)}
        {Array.from({ length: 7 }, (_, i) => <line key={`b${i}`} x1="0" y1={i * 40} x2="400" y2={i * 40} />)}
      </g>
      {fruits.map(([x, y, r, s], i) => {
        const low = Number(s) < 0.7;
        return (
          <g key={i} className={`pop d${i + 1}`}>
            <circle cx={x} cy={y} r={r} className="k-skin" />
            <circle cx={x} cy={y} r={r * 0.82} className="k-flesh" />
            <circle cx={x} cy={y} r={r * 0.26} className="k-core" />
            {Array.from({ length: 10 }, (_, k) => {
              const t = (k / 10) * Math.PI * 2;
              return <ellipse key={k} cx={x + Math.cos(t) * r * 0.45} cy={y + Math.sin(t) * r * 0.45} rx="1.4" ry="2.6"
                transform={`rotate(${(t * 180) / Math.PI + 90} ${x + Math.cos(t) * r * 0.45} ${y + Math.sin(t) * r * 0.45})`} className="k-seed" />;
            })}
            <rect x={x - r - 6} y={y - r - 6} width={(r + 6) * 2} height={(r + 6) * 2} className={low ? "bbox low" : "bbox"} />
            <rect x={x - r - 6} y={y - r - 20} width="68" height="14" className={low ? "a-red" : "a-accent"} />
            <text x={x - r - 2} y={y - r - 10} className="bbox-t">kiwi {s}</text>
          </g>
        );
      })}
      <rect x="0" y="0" width="400" height="3" className="scanline" />
    </>
  );
}

const ARTS = {
  "escape-from-zona-sur": Escape,
  cumbrecert: Cumbre,
  "balancin-tenaz": Balancin,
  "juego-de-autos-procedural": Racing,
  "ml-vision-por-computadora": Kiwi,
};

export function hasArt(slug) { return slug in ARTS; }

export default function ProjectArt({ slug, className = "" }) {
  const reduced = useReducedMotion();
  const Art = ARTS[slug];
  if (!Art) return null;
  return (
    <svg className={`art ${className}`} viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <Art reduced={reduced} />
    </svg>
  );
}
