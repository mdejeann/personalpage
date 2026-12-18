import { asset } from "../lib/asset.js";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "../i18n.jsx";
import { projects, experience } from "../data/content.js";
import { toggleTheme, copyText, EMAIL, GITHUB, LINKEDIN, cvFiles } from "../theme.js";

const SECTIONS = [["top", "Inicio / Home"], ["servicios", "nav.services"], ["proyectos", "nav.projects"], ["experiencia", "nav.experience"], ["skills", "nav.skills"], ["contacto", "nav.contact"]];

// ⌘K / Ctrl+K palette to jump anywhere on the site.
export default function CommandPalette({ open, setOpen }) {
  const { t, pick, lang, setLang } = useLang();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const input = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement;
      setQ(""); setIdx(0);
      requestAnimationFrame(() => input.current?.focus());
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      lastFocus.current?.focus?.();
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const items = useMemo(() => {
    const go = (to) => () => navigate(to);
    const ext = (url) => () => window.open(url, "_blank", "noopener");
    const all = [
      ...SECTIONS.map(([id, k]) => ({ group: t("cmd.sections"), icon: "#", label: k.includes(".") ? t(k) : k, run: go({ pathname: "/", hash: `#${id}` }) })),
      ...projects.map((p) => ({ group: t("cmd.projects"), icon: "◆", label: pick(p.title), hint: pick(p.tag), extra: `${pick(p.summary)} ${p.stack.map(pick).join(" ")}`, run: go(`/proyectos/${p.slug}`) })),
      ...experience.map((e) => ({ group: t("cmd.exp"), icon: e.kind === "work" ? "●" : "▲", label: pick(e.title), hint: e.org, extra: pick(e.summary), run: go(`/experiencia/${e.slug}`) })),
      { group: t("cmd.actions"), icon: "◐", label: t("cmd.theme"), run: toggleTheme },
      { group: t("cmd.actions"), icon: "⇄", label: t("cmd.lang"), run: () => setLang(lang === "es" ? "en" : "es") },
      { group: t("cmd.actions"), icon: "@", label: t("cmd.copy"), hint: EMAIL, run: () => copyText(EMAIL) },
      { group: t("cmd.actions"), icon: "↗", label: t("cmd.github"), hint: "github.com/mdejeann", run: ext(GITHUB) },
      { group: t("cmd.actions"), icon: "↗", label: t("cmd.linkedin"), run: ext(LINKEDIN) },
      ...cvFiles(lang).map(([f, l]) => ({ group: t("cmd.actions"), icon: "⤓", label: `${t("cmd.cv")} · ${l}`, run: ext(asset(`/assets/cv/${f}`)) })),
    ];
    const n = q.trim().toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
    if (!n) return all;
    return all.filter((it) => `${it.label} ${it.hint || ""} ${it.group} ${it.extra || ""}`.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").includes(n));
  }, [q, t, pick, lang, setLang, navigate]);

  useEffect(() => { setIdx(0); }, [q]);

  const run = (it) => { setOpen(false); setTimeout(it.run, 10); };
  const onKeyDown = (e) => {
    if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(items.length - 1, i + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(0, i - 1)); }
    else if (e.key === "Enter" && items[idx]) { e.preventDefault(); run(items[idx]); }
    else if (e.key === "Tab") { e.preventDefault(); }
  };

  useEffect(() => {
    document.getElementById(`cmd-${idx}`)?.scrollIntoView({ block: "nearest" });
  }, [idx]);

  let lastGroup = null;
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="cmd-backdrop" onMouseDown={() => setOpen(false)}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
          <motion.div className="cmd" role="dialog" aria-modal="true" aria-label={t("cmd.open")}
            onMouseDown={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }} transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}>
            <div className="cmd-input">
              <span className="mono" aria-hidden="true">⌘</span>
              <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKeyDown}
                placeholder={t("cmd.placeholder")} aria-label={t("cmd.placeholder")}
                role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-activedescendant={items[idx] ? `cmd-${idx}` : undefined} />
              <kbd className="mono">esc</kbd>
            </div>
            <ul className="cmd-list" id="cmd-list" role="listbox">
              {items.length === 0 && <li className="cmd-empty">{t("cmd.empty")}</li>}
              {items.map((it, i) => {
                const head = it.group !== lastGroup ? (lastGroup = it.group) : null;
                return (
                  <li key={`${it.group}-${it.label}`} role="presentation">
                    {head && <div className="cmd-group mono">{head}</div>}
                    <div id={`cmd-${i}`} role="option" aria-selected={i === idx} className="cmd-item"
                      onMouseMove={() => setIdx(i)} onClick={() => run(it)}>
                      <span className="cmd-icon mono" aria-hidden="true">{it.icon}</span>
                      <span className="cmd-label">{it.label}</span>
                      {it.hint && <span className="cmd-hint mono">{it.hint}</span>}
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="cmd-foot mono">{t("cmd.hint")}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
