import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import RouteLoader from "./components/RouteLoader.jsx";
import CommandPalette from "./components/CommandPalette.jsx";
import { ScrollProgress, CursorGlow } from "./components/Fx.jsx";
import MatrixRain from "./components/MatrixRain.jsx";
import Home from "./pages/Home.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";
import ExperiencePage from "./pages/ExperiencePage.jsx";
import NotFound from "./pages/NotFound.jsx";
import { useLang } from "./i18n.jsx";

export default function App() {
  const location = useLocation();
  const reduced = useReducedMotion();
  const { t } = useLang();
  const duration = reduced ? 250 : 900;

  // `shown` lags behind the real location while the loader plays, so the
  // route change is never instant.
  const [shown, setShown] = useState(location);
  const [loading, setLoading] = useState(true);
  const [target, setTarget] = useState(location.pathname);
  const [palette, setPalette] = useState(false);

  // First load
  useEffect(() => {
    const id = setTimeout(() => setLoading(false), duration);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (location.pathname === shown.pathname) {
      setShown(location); // only hash/search changed: no loader
      return undefined;
    }
    setTarget(location.pathname);
    setLoading(true);
    const id = setTimeout(() => {
      setShown(location);
      setLoading(false);
    }, duration);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  // Scroll: to the hash target if any, otherwise to the top on page change.
  useEffect(() => {
    if (loading) return;
    const id = requestAnimationFrame(() => {
      const el = shown.hash ? document.getElementById(decodeURIComponent(shown.hash.slice(1))) : null;
      if (el) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(id);
  }, [shown, loading, reduced]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">{t("skip")}</a>
      <ScrollProgress />
      <CursorGlow />
      <MatrixRain />
      <Header onOpenPalette={() => setPalette(true)} />
      <CommandPalette open={palette} setOpen={setPalette} />
      <AnimatePresence>
        {loading && <RouteLoader key={target} path={target} duration={duration} reduced={reduced} />}
      </AnimatePresence>
      <AnimatePresence mode="wait">
        <motion.main
          id="main"
          key={shown.pathname}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          <Routes location={shown}>
            <Route path="/" element={<Home />} />
            <Route path="/proyectos/:slug" element={<ProjectPage />} />
            <Route path="/experiencia/:slug" element={<ExperiencePage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer onOpenPalette={() => setPalette(true)} />
    </MotionConfig>
  );
}
