import { store } from "./i18n.jsx";

export function toggleTheme() {
  const root = document.documentElement;
  const isDark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = isDark ? "light" : "dark";
  store.set("theme", root.dataset.theme);
}

export const EMAIL = "mdejean@fi.uba.ar";
export const GITHUB = "https://github.com/mdejeann";
export const LINKEDIN = "https://www.linkedin.com/in/matias-dejean-gonzalez-5977571a9/";

export function cvFiles(lang) {
  return lang === "en"
    ? [["Matias-Dejean-Software-Developer-EN.pdf", "Software Developer"], ["Matias-Dejean-AI-Data-EN.pdf", "AI & Data"]]
    : [["Matias-Dejean-Desarrollo-Software-ES.pdf", "Desarrollo de Software"], ["Matias-Dejean-IA-Datos-ES.pdf", "IA y Datos"]];
}

export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
}
