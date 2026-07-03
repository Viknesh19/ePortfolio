// Resolve a path inside /public against the configured Vite base URL, so assets
// work on GitHub Pages (subpath), Vercel, and a custom domain without changes.
export const asset = (path: string): string =>
  import.meta.env.BASE_URL + path.replace(/^\/+/, '')
