/** Era layers of one site: /2012/ and /2025/ share the top bar; the era lives in the URL path. */
export type Era = "2012" | "2025";

export function currentEra(): Era {
  if (typeof location === "undefined") return "2012";
  return /\/2025(\/|$)/.test(location.pathname) ? "2025" : "2012";
}

/** Relative href to the other era's layer, robust under any hosting base path. */
export function eraHref(target: Era): string {
  if (typeof location === "undefined") return target === "2025" ? "2025/" : "2012/";
  const inLayer = /\/(2012|2025)(\/|$)/.test(location.pathname);
  const dir = target === "2025" ? "2025/" : "2012/";
  return inLayer ? "../" + dir : dir;
}
