import { Link } from "react-router-dom";
import { useLang } from "../i18n.jsx";
import useTitle from "./useTitle.js";

export default function NotFound() {
  const { t } = useLang();
  useTitle(t("notfound.t"));
  return (
    <section className="section detail">
      <div className="wrap">
        <p className="mono num">404</p>
        <h1 className="detail-title">{t("notfound.t")}</h1>
        <p className="lead">{t("notfound.d")}</p>
        <Link className="btn" to="/">{t("detail.back")}</Link>
      </div>
    </section>
  );
}
