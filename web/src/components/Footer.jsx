import { Link } from "react-router-dom";
import { useLang } from "../i18n.jsx";
import Logo from "./Logo.jsx";
import { EMAIL, GITHUB, LINKEDIN } from "../theme.js";

export default function Footer({ onOpenPalette }) {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="footer-word" aria-hidden="true">MATIAS DEJEAN</div>
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <Logo />
          <div className="mono">
            <div>© {new Date().getFullYear()} MDG Digital &amp; Software Solutions</div>
            <div className="muted">{t("footer.made")}</div>
          </div>
        </div>
        <nav className="footer-links mono" aria-label="Footer">
          <a href={`mailto:${EMAIL}`}>Email</a>
          <a href={GITHUB} target="_blank" rel="noopener">GitHub</a>
          <a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a>
          <button type="button" onClick={onOpenPalette}>⌘K</button>
          <Link to={{ pathname: "/", hash: "#top" }}>{t("footer.top")}</Link>
        </nav>
      </div>
    </footer>
  );
}
