import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo.jsx";
import { useLang } from "../i18n.jsx";
import { toggleTheme } from "../theme.js";

const NAV = [
  ["servicios", "nav.services"],
  ["proyectos", "nav.projects"],
  ["experiencia", "nav.experience"],
  ["skills", "nav.skills"],
  ["contacto", "nav.contact"],
];

function useActiveSection(enabled) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (!enabled) { setActive(null); return undefined; }
    let io;
    const id = setTimeout(() => {
      const els = NAV.map(([sid]) => document.getElementById(sid)).filter(Boolean);
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      }, { rootMargin: "-45% 0px -50% 0px" });
      els.forEach((el) => io.observe(el));
    }, 300);
    return () => { clearTimeout(id); io?.disconnect(); };
  }, [enabled]);
  return active;
}

export default function Header({ onOpenPalette }) {
  const { lang, setLang, t } = useLang();
  const { pathname } = useLocation();
  const active = useActiveSection(pathname === "/");
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setMenu(false); }, [pathname]);
  useEffect(() => {
    if (!menu) return undefined;
    const k = (e) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [menu]);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="wrap nav-inner">
        <Link className="brand" to={{ pathname: "/", hash: "#top" }} aria-label="MDG Digital & Software Solutions">
          <Logo />
          <span className="brand-text">Digital &amp; Software Solutions</span>
        </Link>
        <nav className="nav-links" aria-label={t("nav.main")}>
          {NAV.map(([id, key]) => (
            <Link key={id} to={{ pathname: "/", hash: `#${id}` }} className={active === id ? "active" : undefined}
              aria-current={active === id ? "true" : undefined}>
              {active === id && <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
              <span>{t(key)}</span>
            </Link>
          ))}
        </nav>
        <div className="nav-tools">
          <button type="button" className="cmd-trigger" onClick={onOpenPalette} aria-label={t("cmd.open")}>
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm9 16-4-4" /></svg>
            <kbd className="mono">⌘K</kbd>
          </button>
          <div className="lang" role="group" aria-label="Idioma / Language">
            {["es", "en"].map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
            ))}
          </div>
          <button type="button" className="theme-toggle" aria-label={t("theme")} onClick={toggleTheme}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.39 5.39 0 0 1-4.4 2.26 5.4 5.4 0 0 1-3.14-9.8C12.92 3.04 12.46 3 12 3z" /></svg>
          </button>
          <button type="button" className={`burger${menu ? " open" : ""}`} aria-expanded={menu} aria-controls="mobile-menu"
            aria-label={menu ? t("nav.close") : t("nav.menu")} onClick={() => setMenu((m) => !m)}>
            <i /><i />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menu && (
          <motion.nav id="mobile-menu" className="mobile-menu" aria-label={t("nav.main")}
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}>
            {NAV.map(([id, key], i) => (
              <motion.div key={id} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i + 0.05 }}>
                <Link to={{ pathname: "/", hash: `#${id}` }} onClick={() => setMenu(false)}>
                  <span className="mono">0{i + 1}</span> {t(key)}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
