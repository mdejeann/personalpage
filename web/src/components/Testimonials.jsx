import { useState } from "react";
import { useLang } from "../i18n.jsx";
import { testimonials } from "../data/content.js";
import { RevealGroup, RevealItem } from "./Reveal.jsx";

const T = {
  es: { title: "Lo que dicen mis clientes", lead: "Personas y negocios con los que trabajé." },
  en: { title: "What clients say", lead: "People and businesses I've worked with." },
};

export const visibleTestimonials = testimonials.filter((r) => r.name && r.quote);

function Avatar({ r }) {
  const [failed, setFailed] = useState(false);
  const initials = r.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  if (!r.photo || failed) return <span className="review-avatar initials" aria-hidden="true">{initials}</span>;
  return <img className="review-avatar" src={r.photo} alt="" loading="lazy" onError={() => setFailed(true)} />;
}

export default function Testimonials({ SectionTitle, num }) {
  const { lang, pick } = useLang();
  if (visibleTestimonials.length === 0) return null;
  return (
    <section id="reviews" className="section">
      <div className="wrap">
        <SectionTitle num={num} lead={T[lang].lead}>{T[lang].title}</SectionTitle>
        <RevealGroup className="reviews">
          {visibleTestimonials.map((r) => (
            <RevealItem as="figure" key={r.id} className="review" whileHover={{ y: -6 }}>
              <span className="review-mark" aria-hidden="true">“</span>
              <blockquote>{pick(r.quote)}</blockquote>
              <figcaption>
                <Avatar r={r} />
                <span className="review-who">
                  <strong>{r.name}</strong>
                  <span>{pick(r.business)}</span>
                  <span className="mono review-project">{pick(r.project)}</span>
                </span>
              </figcaption>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
