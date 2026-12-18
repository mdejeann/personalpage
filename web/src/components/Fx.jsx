import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { item } from "./Reveal.jsx";

const fine = () => typeof window !== "undefined" && matchMedia("(pointer: fine)").matches;

// Card with 3D tilt + a spotlight that follows the cursor (--mx / --my).
export function TiltCard({ as = "div", className = "", max = 7, children, variants = item, ...rest }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 22 });
  const sry = useSpring(ry, { stiffness: 220, damping: 22 });
  const C = motion[as];
  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current; const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    if (!reduced) { ry.set((px - 0.5) * max * 2); rx.set(-(py - 0.5) * max * 2); }
  };
  const onLeave = () => { rx.set(0); ry.set(0); };
  return (
    <C ref={ref} className={`tilt ${className}`} variants={variants}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
      onPointerMove={onMove} onPointerLeave={onLeave} {...rest}>
      <span className="spot" aria-hidden="true" />
      {children}
    </C>
  );
}

// Element that is gently pulled towards the cursor.
export function Magnetic({ as = "a", strength = 0.3, className, children, ...rest }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const x = useSpring(0, { stiffness: 250, damping: 18 });
  const y = useSpring(0, { stiffness: 250, damping: 18 });
  const C = motion[as];
  const onMove = (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  return (
    <C ref={ref} className={className} style={{ x, y }} onPointerMove={onMove}
      onPointerLeave={() => { x.set(0); y.set(0); }} {...rest}>
      {children}
    </C>
  );
}

// Number that counts up the first time it scrolls into view.
export function Counter({ to, suffix = "", duration = 1.4 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useReducedMotion();
  const [v, setV] = useState(reduced ? to : 0);
  useEffect(() => {
    if (!inView || reduced) { if (reduced) setV(to); return undefined; }
    const c = animate(0, to, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to, duration, reduced]);
  return <span ref={ref} className="counter">{v}{suffix}</span>;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

// Soft glow following the mouse across the whole page (desktop only).
export function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    if (!fine() || matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let raf = 0, tx = -500, ty = -500, x = tx, y = ty;
    const el = ref.current;
    const onMove = (e) => { tx = e.clientX; ty = e.clientY; el.style.opacity = "1"; };
    const tick = () => {
      x += (tx - x) * 0.14; y += (ty - y) * 0.14;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", onMove); };
  }, []);
  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}

// Infinite horizontal ticker.
export function Marquee({ items, reverse = false }) {
  const row = items.map((s, i) => <li key={i}>{s}</li>);
  return (
    <div className={`marquee${reverse ? " reverse" : ""}`} aria-hidden="true">
      <ul className="marquee-track mono">{row}{row}</ul>
    </div>
  );
}
