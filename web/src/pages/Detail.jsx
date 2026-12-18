import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useLang } from "../i18n.jsx";
import { container, item } from "../components/Reveal.jsx";
import SafeImage from "../components/SafeImage.jsx";
import ProjectArt, { hasArt } from "../components/ProjectArt.jsx";
import useTitle from "./useTitle.js";

// Shared layout for /proyectos/:slug and /experiencia/:slug.
export default function Detail({ entry, kicker, meta, backTo, backLabel, next, nextTo }) {
  const { t, pick } = useLang();
  const title = pick(entry.title);
  useTitle(title);
  const hero = entry.cover || entry.images?.[0]?.src;
  const gallery = (entry.images || []).filter((im) => im.src !== hero);
  const bullets = entry.bullets || [];

  return (
    <article className="detail">
      <div className="detail-hero">
        <div className="hero-glow" aria-hidden="true"><i /><i /><i /></div>
        <motion.div className="wrap" variants={container} initial="hidden" animate="show">
          <motion.div variants={item}><Link className="back mono" to={backTo}>{backLabel}</Link></motion.div>
          <motion.p className="kicker mono" variants={item}>{kicker}</motion.p>
          <motion.h1 className="detail-title" variants={item}>{title}</motion.h1>
          <motion.p className="detail-meta" variants={item}>{meta}</motion.p>
          {entry.sub && <motion.p className="lead" variants={item}>{pick(entry.sub)}</motion.p>}
        </motion.div>
      </div>

      <div className="wrap detail-body">
        {!hero && entry.slug && hasArt(entry.slug) && (
          <motion.div className="detail-cover art-cover" initial={{ opacity: 0, y: 30, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
            <ProjectArt slug={entry.slug} />
          </motion.div>
        )}
        {hero && (
          <motion.div className="detail-cover" initial={{ opacity: 0, y: 30, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
            <SafeImage src={hero} alt={pick(entry.images?.[0]?.alt) || title} loading="eager" />
          </motion.div>
        )}

        <div className="detail-grid">
          <motion.div className="detail-text" variants={container} initial="hidden" animate="show">
            {entry.description.map((para, i) => <motion.p key={i} variants={item}>{pick(para)}</motion.p>)}
            {bullets.length > 0 && (
              <>
                <motion.h2 className="detail-h" variants={item}>{t("detail.highlights")}</motion.h2>
                <motion.ul className="bullets" variants={item}>{bullets.map((b, i) => <li key={i}>{pick(b)}</li>)}</motion.ul>
              </>
            )}
          </motion.div>

          <motion.aside className="detail-side" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.25 }}>
            <h2 className="detail-h">{t("detail.stack")}</h2>
            <ul className="chips mono">{entry.stack.map((s, i) => <li key={i}>{pick(s)}</li>)}</ul>
            {(entry.repo || entry.liveUrl) && (
              <>
                <h2 className="detail-h">{t("detail.links")}</h2>
                <div className="detail-links">
                  {entry.liveUrl && <a className="btn primary" href={entry.liveUrl} target="_blank" rel="noopener">{t("link.live")}</a>}
                  {entry.repo && <a className="btn" href={entry.repo} target="_blank" rel="noopener">{t("link.repo")}</a>}
                </div>
              </>
            )}
          </motion.aside>
        </div>

        {gallery.length > 0 && (
          <section className="gallery">
            <h2 className="detail-h">{t("detail.gallery")}</h2>
            <div className="gallery-grid">
              {gallery.map((im) => <SafeImage key={im.src} src={im.src} alt={pick(im.alt)} />)}
            </div>
          </section>
        )}

        <nav className="detail-nav">
          <Link className="btn" to={backTo}>{backLabel}</Link>
          {next && (
            <Link className="next-card" to={nextTo}>
              <span className="mono">{t("detail.next")} →</span>
              <strong>{pick(next.title)}</strong>
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
