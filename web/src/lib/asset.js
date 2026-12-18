/** Prefix a public-folder path with Vite's base URL so assets resolve on sub-path hosts (e.g. GitHub Pages). */
export const asset = (p) => import.meta.env.BASE_URL + p.replace(/^\//, "");
