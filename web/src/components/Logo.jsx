import { motion } from "framer-motion";
// Circular G emblem with red M (same artwork as the static site's header).
// Navy parts use currentColor so it follows the light/dark theme.
export const ARC = "M426.1 161.5 A160 160 0 1 0 458.4 282.3 L388.4 282.3";
export const M_TRANSFORM = "translate(278.0 258.0) scale(1.312) translate(-303 -260)";
export const RED = "#E3172B";

export default function Logo({ className = "brand-logo" }) {
  return (
    <svg className={className} viewBox="90 50 420 420" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
      <path d={ARC} fill="none" stroke="currentColor" strokeWidth="30" strokeLinejoin="miter" strokeLinecap="butt" />
      <g transform={M_TRANSFORM}>
        <path d="M238.0 204 L270.0 286 L302.0 204" fill="none" stroke={RED} strokeWidth="12" strokeLinejoin="miter" strokeMiterlimit="10" />
        <path d="M312 196 H324 A64.0 64.0 0 0 1 324 324 H312 V310 H324 A50.0 50.0 0 0 0 324 210 H312 Z" fill={RED} />
        <rect x="222" y="196" width="32" height="6" fill={RED} />
        <rect x="228" y="196" width="20" height="128" fill={RED} />
        <rect x="222" y="318" width="32" height="6" fill={RED} />
        <rect x="286" y="196" width="32" height="6" fill={RED} />
        <rect x="292" y="196" width="20" height="128" fill={RED} />
        <rect x="286" y="318" width="32" height="6" fill={RED} />
      </g>
    </svg>
  );
}

// Large hero version: the G arc draws itself and the red M rises in.
// Lives in its own module-level component so the header logo stays static.

export function AnimatedLogo({ className = "hero-logo", delay = 0.3 }) {
  const cols = [{ x: 228, d: 0.55 }, { x: 292, d: 0.7 }];
  return (
    <svg className={className} viewBox="90 50 420 420" aria-hidden="true" focusable="false">
      <motion.path d={ARC} fill="none" stroke="currentColor" strokeWidth="30" strokeLinejoin="miter"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, delay, ease: [0.65, 0, 0.35, 1] }} />
      <g transform={M_TRANSFORM}>
        <motion.path d="M238.0 204 L270.0 286 L302.0 204" fill="none" stroke={RED} strokeWidth="12" strokeMiterlimit="10"
          initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: delay + 0.9 }} />
        <motion.path d="M312 196 H324 A64.0 64.0 0 0 1 324 324 H312 V310 H324 A50.0 50.0 0 0 0 324 210 H312 Z" fill={RED}
          initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: delay + 1 }} />
        {cols.map((c) => (
          <motion.g key={c.x} style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
            initial={{ scaleY: 0, opacity: 0 }} animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: delay + c.d, ease: [0.22, 1, 0.36, 1] }}>
            <rect x={c.x - 6} y="196" width="32" height="6" fill={RED} />
            <rect x={c.x} y="196" width="20" height="128" fill={RED} />
            <rect x={c.x - 6} y="318" width="32" height="6" fill={RED} />
          </motion.g>
        ))}
      </g>
    </svg>
  );
}
