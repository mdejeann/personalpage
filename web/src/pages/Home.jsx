import { asset } from "../lib/asset.js";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLang } from "../i18n.jsx";
import { projects, experience, events } from "../data/content.js";
import { RevealGroup, RevealItem, container, item } from "../components/Reveal.jsx";
import SafeImage from "../components/SafeImage.jsx";
import Constellation from "../components/Constellation.jsx";
import ProjectArt from "../components/ProjectArt.jsx";
import { TiltCard, Magnetic, Counter, Marquee } from "../components/Fx.jsx";
import HeroEmblem from "../components/HeroEmblem.jsx";
import { EMAIL, GITHUB, LINKEDIN, cvFiles, copyText } from "../theme.js";
import useTitle from "./useTitle.js";
import Testimonials, { visibleTestimonials } from "../components/Testimonials.jsx";

const LANGS = ["Python", "JavaScript", "TypeScript", "Rust", "Scala", "SQL", "Shell (Bash)", "C", "R", "GDScript"];
const TECH = ["Python", "JavaScript", "TypeScript", "React", "Node.js", "Express", "tRPC", "Drizzle", "SQL", "MySQL", "PostgreSQL", "SQLite", "Godot 4", "GDScript", "Beehave", "Vitest", "Postman", "Git", "GitHub Copilot", "Rust", "Scala", "C", "R", "Scrum"];

function SectionTitle({ num, children, lead }) {
  return (
    <header className="section-head">
      <motion.p className="section-num mono" initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <span>{num}</span><i aria-hidden="true" />
      </motion.p>
      <motion.h2 className="section-title" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </motion.h2>
      {lead && (
        <motion.p className="section-lead" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}>{lead}</motion.p>
      )}
    </header>
  );
}

/* ---------------- HERO ---------------- */

function RotatingWord() {
  const { t } = useLang();
  const reduced = useReducedMotion();
  const words = [t("hero.r0"), t("hero.r1"), t("hero.r2"), t("hero.r3")];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return undefined;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [reduced, words.length]);
  return (
    <span className="rotator">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={`${words[i]}`} className="rotator-word"
          initial={{ y: "70%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-70%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const TERM = [
  ["$ ", "whoami"],
  ["", "matias.dejean"],
  ["$ ", "cat stack.txt"],
  ["", "python · javascript · typescript"],
  ["", "rust · scala · sql · c · r · gdscript"],
  ["$ ", "ls proyectos/"],
  ["", "EscapeFromZonaSur/  CumbreCert/"],
  ["", "BalancinTenaz/      racing-astar/"],
  ["", "kiwi-vision/"],
];

function Terminal() {
  const reduced = useReducedMotion();
  const total = TERM.reduce((n, [, l]) => n + l.length, 0);
  const [n, setN] = useState(reduced ? total : 0);
  useEffect(() => {
    if (reduced) return undefined;
    let c = 0;
    const id = setInterval(() => { c += 1; setN(c); if (c >= total) clearInterval(id); }, 28);
    return () => clearInterval(id);
  }, [reduced, total]);
  let left = n;
  return (
    <pre className="mono">
      {TERM.map(([p, line], i) => {
        if (left <= 0 && i > 0) return null;
        const shown = line.slice(0, Math.max(0, left));
        left -= line.length;
        const typing = left < 0 || (left === 0 && n < total);
        return <div key={i}>{p && <span className="c">{p}</span>}{shown}{typing && <span className="caret">▍</span>}</div>;
      })}
      {n >= total && <div><span className="c">$ </span><span className="caret">▍</span></div>}
    </pre>
  );
}

function BaClock() {
  const { lang } = useLang();
  const fmt = () => new Intl.DateTimeFormat(lang === "en" ? "en-US" : "es-AR", {
    hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "America/Argentina/Buenos_Aires",
  }).format(new Date());
  const [now, setNow] = useState(fmt);
  useEffect(() => {
    setNow(fmt());
    const id = setInterval(() => setNow(fmt()), 15000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);
  return <span>{now}</span>;
}

function Hero() {
  const { t } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const name = "Matias Dejean";

  return (
    <section className="hero" id="top" ref={ref}>
      <Constellation />
      <div className="hero-glow" aria-hidden="true"><i /><i /><i /></div>
      <motion.div className="wrap hero-grid" style={{ y, opacity: fade }}>
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div className="hero-avatar-row" variants={item}>
            <SafeImage src={asset("/img/matias.webp")} srcSet={`${asset("/img/matias-400.webp")} 400w, ${asset("/img/matias.webp")} 800w`} sizes="96px" alt="Matias Dejean" className="avatar avatar-hero" loading="eager" />
          </motion.div>
          <motion.p className="hero-hi mono" variants={item}>
            <span className="dot" aria-hidden="true" /> {t("hero.hi")}
          </motion.p>
          <h1 className="hero-name" aria-label={name}>
            {name.split(" ").map((word, wi) => (
              <span className="word" key={wi} aria-hidden="true">
                {word.split("").map((ch, ci) => (
                  <motion.span key={ci} className="ch"
                    initial={{ y: "110%", rotate: 8, opacity: 0 }}
                    animate={{ y: 0, rotate: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.15 + (wi * 6 + ci) * 0.035, ease: [0.22, 1, 0.36, 1] }}>
                    {ch}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>
          <motion.p className="hero-role" variants={item}>
            <span className="muted">{t("hero.pre")}</span> <RotatingWord />
          </motion.p>
          <motion.p className="lead" variants={item}>{t("hero.lead")}</motion.p>
          <motion.div className="cta" variants={item}>
            <Magnetic className="btn primary big" href="#proyectos">
              {t("hero.cta1")} <span aria-hidden="true">→</span>
            </Magnetic>
            <Magnetic className="btn big" href="#contacto">{t("hero.cta2")}</Magnetic>
          </motion.div>
          <motion.ul className="stats" variants={item}>
            <li><strong><Counter to={projects.length} /></strong><span>{t("stat.projects")}</span></li>
            <li><strong><Counter to={3} suffix={t("stat.yearSuffix")} /></strong><span>{t("stat.year")}</span></li>
            <li><strong><Counter to={LANGS.length} /></strong><span>{t("stat.langs")}</span></li>
            <li><strong><Counter to={3} /></strong><span>{t("stat.spoken")}</span></li>
          </motion.ul>
        </motion.div>

        <motion.div className="hero-side" initial={{ opacity: 0, y: 30, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}>
          <HeroEmblem>
            <div className="em-brand">
              <strong>MDG</strong>
              <span className="mono">Digital &amp; Software Solutions</span>
            </div>
            <div className="terminal em-terminal" aria-hidden="true">
              <div className="term-bar"><i /><i /><i /><span className="mono">~/mdg — zsh</span></div>
              <Terminal />
            </div>
          </HeroEmblem>
          <div className="hero-cards">
            <div className="mini-card now">
              <span className="mono label"><span className="dot" aria-hidden="true" /> {t("hero.now")}</span>
              <span>{t("hero.nowText")}</span>
            </div>
            <div className="mini-card">
              <span className="mono label">📍 {t("hero.local")}</span>
              <span className="clock mono"><BaClock /> <small>GMT-3</small></span>
            </div>
          </div>
        </motion.div>
      </motion.div>
      <a className="scroll-cue mono" href="#servicios" aria-label={t("hero.scroll")}>
        <span className="mouse" aria-hidden="true"><i /></span>{t("hero.scroll")}
      </a>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */

const SERVICE_ICONS = {
  web: <svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="9" width="38" height="30" rx="5" /><path d="M5 17h38M11 13h.01M15 13h.01M19 13h.01M19 25l-5 4 5 4M29 25l5 4-5 4M26 23l-4 12" /></svg>,
  ai: <svg viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="8" width="32" height="32" rx="3" strokeDasharray="4 4" /><circle cx="24" cy="24" r="8" /><path d="M24 4v6M24 38v6M4 24h6M38 24h6" /><circle cx="24" cy="24" r="2" /></svg>,
  games: <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="10" cy="12" r="4" /><circle cx="38" cy="14" r="4" /><circle cx="24" cy="36" r="4" /><circle cx="12" cy="34" r="3" /><path d="M13 14l8 19M35 17l-9 16M14 12h20M12 31l-1-15" /></svg>,
};

function Services() {
  const { t } = useLang();
  const list = ["web", "ai", "games"];
  return (
    <section id="servicios" className="section">
      <div className="wrap">
        <SectionTitle num="01" lead={t("services.lead")}>{t("services.title")}</SectionTitle>
        <RevealGroup className="services">
          {list.map((k, i) => (
            <TiltCard as="article" className={`card service s-${k}`} key={k}>
              <span className="service-num mono">0{i + 1}</span>
              <div className="service-icon">{SERVICE_ICONS[k]}</div>
              <h3>{t(`services.${k}.t`)}</h3>
              <p>{t(`services.${k}.d`)}</p>
            </TiltCard>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

/* ---------------- PROJECTS ---------------- */

function ProjectCard({ p, index }) {
  const { t, pick } = useLang();
  const big = index === 0;
  return (
    <TiltCard as="article" max={big ? 3 : 5} className={`project p-${index}${big ? " featured" : ""}`}>
      <div className="project-media">
        {p.cover
          ? <SafeImage src={p.cover} alt="" className="project-thumb" />
          : <ProjectArt slug={p.slug} />}
        <span className={`tag floating${p.live ? " live" : ""}`}>
          {p.live && <span className="dot" aria-hidden="true" />}{pick(p.tag)}
        </span>
      </div>
      <div className="project-body">
        <h3><Link className="stretched" to={`/proyectos/${p.slug}`}>{pick(p.title)}</Link></h3>
        {p.sub && <p className="project-sub">{pick(p.sub)}</p>}
        <p className="project-sum">{pick(p.summary)}</p>
        {big && p.bullets.length > 0 && (
          <ul className="bullets">{p.bullets.map((b, i) => <li key={i}>{pick(b)}</li>)}</ul>
        )}
        <ul className="chips mono">{p.stack.map((s, i) => <li key={i}>{pick(s)}</li>)}</ul>
        <div className="project-links">
          <span className="link details">{t("link.details")}</span>
          {p.repo && <a className="link above" href={p.repo} target="_blank" rel="noopener">{t("link.repo")}</a>}
          {p.liveUrl && <a className="link above" href={p.liveUrl} target="_blank" rel="noopener">{t("link.live")}</a>}
        </div>
      </div>
    </TiltCard>
  );
}

function Projects() {
  const { t } = useLang();
  return (
    <section id="proyectos" className="section alt">
      <div className="wrap">
        <SectionTitle num="02" lead={t("projects.lead")}>{t("projects.title")}</SectionTitle>
        <RevealGroup className="bento">
          {projects.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}
        </RevealGroup>
        <p className="more"><Magnetic className="btn" href={GITHUB} target="_blank" rel="noopener">{t("projects.more")}</Magnetic></p>
      </div>
    </section>
  );
}

/* ---------------- EXPERIENCE ---------------- */

function Experience() {
  const { t, pick } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const [failed, setFailed] = useState(0);

  return (
    <section id="experiencia" className="section">
      <div className="wrap">
        <SectionTitle num="03" lead={t("exp.lead")}>{t("exp.title")}</SectionTitle>
        <div className="tl" ref={ref}>
          <div className="tl-rail" aria-hidden="true"><motion.i style={{ scaleY: scrollYProgress }} /></div>
          <ol className="tl-list">
            {experience.map((e, i) => (
              <motion.li key={e.slug} className={`tl-row ${i % 2 ? "right" : "left"}`}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                <span className={`tl-node ${e.kind}`} aria-hidden="true">{e.kind === "work" ? "●" : "▲"}</span>
                <TiltCard className="tl-card" max={4}>
                  <div className="tl-top">
                    <span className="when mono">{pick(e.period)}</span>
                    <span className={`kind mono ${e.kind}`}>{t(`exp.kind.${e.kind}`)}</span>
                  </div>
                  {e.cover && (
                    <div className="tl-media">
                      <SafeImage src={e.cover} alt={pick(e.images?.[0]?.alt) || ""} />
                    </div>
                  )}
                  <h3><Link className="stretched" to={`/experiencia/${e.slug}`}>{pick(e.title)}</Link></h3>
                  <p className="org">{e.org}</p>
                  <p className="tl-sum">{pick(e.summary)}</p>
                  <ul className="chips mono">{e.stack.map((s, k) => <li key={k}>{pick(s)}</li>)}</ul>
                  <span className="tl-arrow mono" aria-hidden="true">→</span>
                </TiltCard>
              </motion.li>
            ))}
          </ol>
        </div>
        {failed < events.length && (
          <div className="events">
            <h3 className="events-title mono">{t("exp.events")}</h3>
            <RevealGroup className="events-strip">
              {events.map((ev) => (
                <RevealItem key={ev.src} className="event" whileHover={{ scale: 1.015 }}>
                  <SafeImage src={ev.src} alt={pick(ev.alt)} caption={ev.caption} onFail={() => setFailed((n) => n + 1)} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------- SKILLS ---------------- */

function Skills() {
  const { t } = useLang();
  const reduced = useReducedMotion();
  const spoken = [["spk.es", "lvl.native", 1], ["spk.en", "lvl.ia", 0.75], ["spk.fr", "lvl.basic", 0.3]];
  return (
    <section id="skills" className="section alt">
      <div className="wrap">
        <SectionTitle num="04" lead={t("skills.lead")}>{t("skills.title")}</SectionTitle>
        <RevealGroup className="skills-bento">
          <TiltCard className="skill-card sk-lang" max={3}>
            <h3 className="mono">{t("skills.lang")}</h3>
            <ul className="lang-grid">
              {LANGS.map((l) => <li key={l}><span className="mono">{l}</span></li>)}
            </ul>
          </TiltCard>
          <TiltCard className="skill-card sk-tools" max={4}>
            <h3 className="mono">{t("skills.tools")}</h3>
            <ul className="chips mono">{["Git", "GitHub", "GitHub Copilot", "Postman", "MySQL", "PostgreSQL", "Godot 4", "RStudio"].map((c) => <li key={c}>{c}</li>)}</ul>
          </TiltCard>
          <TiltCard className="skill-card sk-ml" max={4}>
            <h3 className="mono">{t("skills.ml")}</h3>
            <ul className="chips mono">{[t("skills.ml1"), t("skills.ml2"), t("chip.detection")].map((c) => <li key={c}>{c}</li>)}</ul>
            <ProjectArt slug="ml-vision-por-computadora" className="sk-art" />
          </TiltCard>
          <TiltCard className="skill-card sk-method" max={4}>
            <h3 className="mono">{t("skills.method")}</h3>
            <ul className="chips mono">{["Scrum", t("skills.m2"), t("skills.m3")].map((c) => <li key={c}>{c}</li>)}</ul>
          </TiltCard>
          <TiltCard className="skill-card sk-spoken" max={4}>
            <h3 className="mono">{t("skills.spoken")}</h3>
            <ul className="meters">
              {spoken.map(([n, l, v]) => (
                <li key={n}>
                  <div className="meter-top"><span>{t(n)}</span><span className="mono muted">{t(l)}</span></div>
                  <div className="meter" role="presentation">
                    <motion.i initial={{ scaleX: reduced ? v : 0 }} whileInView={{ scaleX: v }} viewport={{ once: true }}
                      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }} />
                  </div>
                </li>
              ))}
            </ul>
          </TiltCard>
        </RevealGroup>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */

function Contact() {
  const { t, lang } = useLang();
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    if (await copyText(EMAIL)) { setCopied(true); setTimeout(() => setCopied(false), 1800); }
  };
  return (
    <section id="contacto" className="section contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="wrap">
        <SectionTitle num={visibleTestimonials.length ? "06" : "05"}>{t("contact.title")}</SectionTitle>
        <motion.h3 className="contact-big" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          {t("contact.big")}<span className="accent">.</span>
        </motion.h3>
        <div className="contact-intro">
          <SafeImage src={asset("/img/matias-400.webp")} alt="Matias Dejean" className="avatar avatar-contact" />
          <p className="lead">{t("contact.lead")}</p>
        </div>

        <div className="email-row">
          <Magnetic className="email-big" href={`mailto:${EMAIL}`} strength={0.15}>{EMAIL}</Magnetic>
          <button type="button" className="btn copy" onClick={onCopy} aria-live="polite">
            {copied ? t("contact.copied") : t("contact.copy")}
          </button>
        </div>

        <RevealGroup className="contact-grid">
          <TiltCard as="a" className="contact-item" href={GITHUB} target="_blank" rel="noopener" max={6}>
            <span className="mono label">GitHub</span><span>github.com/mdejeann</span><span className="arrow" aria-hidden="true">↗</span>
          </TiltCard>
          <TiltCard as="a" className="contact-item" href={LINKEDIN} target="_blank" rel="noopener" max={6}>
            <span className="mono label">LinkedIn</span><span>Matias Dejean</span><span className="arrow" aria-hidden="true">↗</span>
          </TiltCard>
          {cvFiles(lang).map(([file, label]) => (
            <TiltCard as="a" key={file} className="contact-item cv-item" href={asset(`/assets/cv/${file}`)} target="_blank" rel="noopener" max={6}>
              <span className="mono label">{t("cv.title")} · PDF</span><span>{label}</span><span className="arrow" aria-hidden="true">⤓</span>
            </TiltCard>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

export default function Home() {
  useTitle(null);
  return (
    <>
      <Hero />
      <div className="ticker">
        <Marquee items={TECH} />
        <Marquee items={[...TECH].reverse()} reverse />
      </div>
      <Services />
      <Projects />
      <Experience />
      <Skills />
      <Testimonials SectionTitle={SectionTitle} num="05" />
      <Contact />
    </>
  );
}
