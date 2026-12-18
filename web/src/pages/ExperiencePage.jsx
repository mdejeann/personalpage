import { useParams } from "react-router-dom";
import { useLang } from "../i18n.jsx";
import { experience } from "../data/content.js";
import Detail from "./Detail.jsx";
import NotFound from "./NotFound.jsx";

export default function ExperiencePage() {
  const { slug } = useParams();
  const { t, pick } = useLang();
  const i = experience.findIndex((e) => e.slug === slug);
  if (i < 0) return <NotFound />;
  const e = experience[i];
  const next = experience[(i + 1) % experience.length];
  return (
    <Detail
      entry={e}
      kicker={`/experiencia/${e.slug} · ${t(e.kind === "work" ? "exp.work" : "exp.edu")}`}
      meta={`${e.org} · ${pick(e.period)}`}
      backTo={{ pathname: "/", hash: "#experiencia" }}
      backLabel={t("detail.backExp")}
      next={next}
      nextTo={`/experiencia/${next.slug}`}
    />
  );
}
