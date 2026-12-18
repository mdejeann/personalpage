import { useState } from "react";

// Renders nothing if the image is missing, so absent files degrade gracefully.
export default function SafeImage({ src, alt, className, onFail, caption, figureClass = "figure", ...rest }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) return null;
  const img = (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => { setFailed(true); onFail?.(); }}
      {...rest}
    />
  );
  if (!caption) return img;
  return (
    <figure className={figureClass}>
      {img}
      <figcaption className="mono">{caption}</figcaption>
    </figure>
  );
}
