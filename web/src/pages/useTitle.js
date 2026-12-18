import { useEffect } from "react";

const BASE = "Matias Dejean — MDG Digital & Software Solutions";
export default function useTitle(title) {
  useEffect(() => { document.title = title ? `${title} · ${BASE}` : BASE; }, [title]);
}
