import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { AnimatedLogo } from "./Logo.jsx";

// Big layered hero emblem: nested, extruded rounded "diamonds" and rings in
// tints of the page background, with the crisp MDG logo in the middle.
// Each layer moves a different amount with the pointer (depth parallax).
export default function HeroEmblem({ children }) {
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduced) return undefined;
    const onMove = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, mx, my]);

  const depth = (d) => ({
    x: useTransform(sx, (v) => v * d),
    y: useTransform(sy, (v) => v * d),
  });
  // hooks are called in a fixed order on every render
  const l1 = depth(-14), l2 = depth(-24), l3 = depth(-36), l4 = depth(-48), lg = depth(-60);

  return (
    <div className="emblem" aria-hidden="true">
      <motion.div className="em-layer em-d1" style={l1}><i /></motion.div>
      <motion.div className="em-layer em-d2" style={l2}><i /></motion.div>
      <motion.div className="em-layer em-ring em-r1" style={l3}><i /></motion.div>
      <motion.div className="em-layer em-ring em-r2" style={l4}><i /></motion.div>
      <motion.div className="em-logo" style={lg}>
        <span className="em-glow" />
        <AnimatedLogo className="em-svg" delay={0.5} />
      </motion.div>
      {children}
    </div>
  );
}
