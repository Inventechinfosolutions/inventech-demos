/** Resolve public assets under the demo base path (e.g. /ewaste-kiadb/). */
export function asset(path: string, version: string | number = 1) {
  const cleaned = path.replace(/^\//, "").replace(/\?.*$/, "")
  const base = import.meta.env.BASE_URL || "/"
  const prefix = base.endsWith("/") ? base : `${base}/`
  return `${prefix}${cleaned}?v=${version}`
}
