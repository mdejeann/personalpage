import { useEffect, useRef } from "react";

// "Matrix"-style falling code, drawn only in the side gutters so it never
// covers content. Mixes katakana/digits with real snippets from the stack.
const GLYPHS = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789{}[]()<>=+-*/;:$#&|";
const SNIPPETS = [
  "const app = express();", "SELECT * FROM users;", "def augment(img):", "func _ready():",
  "EventBus.emit(\"loot\")", "git push origin main", "npm run build", "astar(start, goal)",
  "while open_set:", "export default App;", "INSERT INTO certs", "trpc.router({})",
  "for box in bboxes:", "import numpy as np", "return f + g + h", "if (user.auth)",
];
const FS = 14;
const WRAP = 1400;

export default function MatrixRain() {
  const ref = useRef(null);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, band = 0, cols = [], raf = 0, last = 0;
    let accent = "#E3172B", alt = "#3ddcab", head = "#fff", dark = true;

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      accent = cs.getPropertyValue("--accent").trim() || accent;
      alt = cs.getPropertyValue("--accent-3").trim() || alt;
      head = cs.getPropertyValue("--text").trim() || head;
      dark = cs.colorScheme.includes("dark") || cs.getPropertyValue("color-scheme").includes("dark");
    };

    const makeCol = (x, side) => {
      const code = Math.random() < 0.45;
      const text = code ? SNIPPETS[(Math.random() * SNIPPETS.length) | 0] : null;
      const len = code ? text.length : 8 + ((Math.random() * 18) | 0);
      return {
        x, side, code, text, len,
        chars: Array.from({ length: len }, (_, i) => (code ? text[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0])),
        y: -Math.random() * h * 1.2,
        speed: 0.9 + Math.random() * 2.2,
        green: Math.random() < 0.14,
      };
    };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // gutter = space outside the content box (.wrap) incl. its padding
      const pad = Math.min(64, Math.max(20, w * 0.04));
      band = Math.max(0, (w - Math.min(w, WRAP)) / 2 + pad - 10);
      band = Math.min(band, 340);
      cols = [];
      if (w < 720 || band < 34) return;
      const n = Math.max(2, Math.floor(band / (FS + 4)));
      for (let i = 0; i < n; i++) {
        const off = 6 + i * (FS + 4);
        cols.push(Object.assign(makeCol(off, "l"), { y: Math.random() * h * 1.3 }));
        cols.push(Object.assign(makeCol(w - off - FS, "r"), { y: Math.random() * h * 1.3 }));
      }
    }

    function draw(t) {
      raf = requestAnimationFrame(draw);
      if (t - last < 33 || document.hidden) return; // ~30 fps
      last = t;
      ctx.clearRect(0, 0, w, h);
      ctx.font = `500 ${FS}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      const base = dark ? 0.55 : 0.32;
      for (const c of cols) {
        c.y += c.speed;
        // fade towards the content side
        const dist = c.side === "l" ? c.x : w - c.x - FS;
        const edge = Math.max(0.25, 1 - dist / Math.max(band, 1));
        for (let k = 0; k < c.len; k++) {
          // code reads top-to-bottom: first char lowest-trailing
          const idx = c.code ? c.len - 1 - k : k;
          const y = c.y - k * FS;
          if (y < -FS || y > h + FS) continue;
          if (k === 0) {
            ctx.globalAlpha = Math.min(1, base * 1.7) * edge;
            ctx.fillStyle = head;
          } else {
            ctx.globalAlpha = (1 - k / c.len) * base * edge;
            ctx.fillStyle = c.green ? alt : accent;
          }
          if (!c.code && Math.random() < 0.02) c.chars[idx] = GLYPHS[(Math.random() * GLYPHS.length) | 0];
          ctx.fillText(c.chars[idx], c.x + FS / 2, y);
        }
        if (c.y - c.len * FS > h) Object.assign(c, makeCol(c.x, c.side), { y: -Math.random() * 200 });
      }
      ctx.globalAlpha = 1;
    }

    readColors(); resize();
    window.addEventListener("resize", resize);
    const mo = new MutationObserver(readColors);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener?.("change", readColors);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf); mo.disconnect();
      window.removeEventListener("resize", resize);
      mq.removeEventListener?.("change", readColors);
    };
  }, []);

  return <canvas ref={ref} className="matrix-rain" aria-hidden="true" />;
}
