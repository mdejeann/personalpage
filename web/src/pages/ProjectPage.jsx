import { useParams } from "react-router-dom";
import { useLang } from "../i18n.jsx";
import { projects } from "../data/content.js";
import Detail from "./Detail.jsx";
import NotFound from "./NotFound.jsx";

export default function ProjectPage() {
  const { slug } = useParams();
  const { t, pick } = useLang();
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return <NotFound />;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  return (
    <Detail
      entry={p}
      kicker={`/proyectos/${p.slug} · ${pick(p.tag)}`}
      meta={`${pick(p.role)} · ${pick(p.period)}`}
      backTo={{ pathname: "/", hash: "#proyectos" }}
      backLabel={t("detail.backProjects")}
      next={next}
      nextTo={`/proyectos/${next.slug}`}
    />
  );
}
