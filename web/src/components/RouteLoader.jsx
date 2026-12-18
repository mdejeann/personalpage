import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ARC, M_TRANSFORM, RED } from "./Logo.jsx";
import { useLang } from "../i18n.jsx";

// Full-screen "boot" overlay shown on first load and on every route change.
// Everything animates with transform/opacity/stroke only (no layout work).
export default function RouteLoader({ path, duration, reduced }) {
  const { t } = useLang();
  const [pct, setPct] = useState(0);
  const secs = duration / 1000;

  useEffect(() => {
    if (reduced) return undefined;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      // ease-out so the counter decelerates near 100
      setPct(Math.round((1 - Math.pow(1 - p, 2.2)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [duration, reduced]);

  if (reduced) {
    return (
      <motion.div className="loader" role="status" aria-live="polite"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
        <span className="sr-only">{t("loader.loading")}</span>
      </motion.div>
    );
  }

  const cols = [{ x: 228, w: 20 }, { x: 292, w: 20 }];

  return (
    <motion.div
      className="loader"
      style={{ "--ld": `${secs}s` }}
      role="status"
      aria-live="polite"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
      transition={{ duration: 0.18 }}
    >
      <div className="loader-grid" aria-hidden="true" />
      <div className="loader-scan" aria-hidden="true" />

      <motion.div
        className="loader-core"
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 1.08, opacity: 0, filter: "blur(6px)" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <svg className="loader-ring" viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="94" className="ring-track" />
          <circle cx="100" cy="100" r="94" className="ring-progress" pathLength="1" />
          <circle cx="100" cy="100" r="84" className="ring-dash" />
        </svg>

        {/* CSS-driven so it stays smooth even if the main thread is busy */}
        <svg className="loader-logo" viewBox="90 50 420 420" aria-hidden="true">
          <path className="ld-arc" pathLength="1" d={ARC} fill="none" stroke="currentColor" strokeWidth="30" strokeLinejoin="miter" />
          <g transform={M_TRANSFORM}>
            <path className="ld-v" pathLength="1" d="M238.0 204 L270.0 286 L302.0 204" fill="none" stroke={RED} strokeWidth="12" />
            <path className="ld-d" d="M312 196 H324 A64.0 64.0 0 0 1 324 324 H312 V310 H324 A50.0 50.0 0 0 0 324 210 H312 Z" fill={RED} />
            {cols.map((c, i) => (
              <g key={c.x} className={`ld-col ld-col${i + 1}`}>
                <rect x={c.x - 6} y="196" width="32" height="6" fill={RED} />
                <rect x={c.x} y="196" width={c.w} height="128" fill={RED} />
                <rect x={c.x - 6} y="318" width="32" height="6" fill={RED} />
              </g>
            ))}
          </g>
        </svg>
      </motion.div>

      <div className="loader-hud mono">
        <div className="loader-line">
          <span className="loader-prompt">&gt;</span> {t("loader.loading")} <span className="loader-path">{path}</span>
          <span className="caret">▍</span>
        </div>
        <div className="loader-bar"><i style={{ transform: `scaleX(${pct / 100})` }} /></div>
        <div className="loader-pct">{String(pct).padStart(3, "0")}%</div>
      </div>
    </motion.div>
  );
}
