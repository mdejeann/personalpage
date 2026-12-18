import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
export const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

// Staggered reveal-on-scroll group. Children should use <RevealItem>.
export function RevealGroup({ as = "div", className, children, ...rest }) {
  const C = motion[as];
  return (
    <C className={className} variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -8% 0px" }} {...rest}>
      {children}
    </C>
  );
}

export function RevealItem({ as = "div", className, children, ...rest }) {
  const C = motion[as];
  return <C className={className} variants={item} {...rest}>{children}</C>;
}
