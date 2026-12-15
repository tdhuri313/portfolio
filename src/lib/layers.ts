/*
 * Layer tab state: which optional layers (product, engineering) sit over the page.
 * Design is the page itself, so it's always on and never stored.
 * Shared via ?layers=product,engineering; remembered in localStorage.
 */

export const OPTIONAL_LAYERS = ["product", "engineering"] as const;
export type OptionalLayer = (typeof OPTIONAL_LAYERS)[number];
export type LayerState = Record<OptionalLayer, boolean>;

/* Tab wording. The "+" reads as "adds to the page", since design is the page itself. */
export const LAYER_LABELS = {
  design: "design",
  product: "+ pm notes",
  engineering: "+ dev specs",
} as const;

export const LAYER_PARAM = "layers";
export const LAYERS_STORAGE_KEY = "tanvi:layers";

export const NO_LAYERS: LayerState = { product: false, engineering: false };

/** "product,engineering" → state. Returns null when the value is absent, so callers can fall back. */
export function parseLayers(value: string | null): LayerState | null {
  if (value === null) return null;
  const names = value.split(",");
  return { product: names.includes("product"), engineering: names.includes("engineering") };
}

/** state → "product,engineering", or "" when nothing is on. */
export function serializeLayers(state: LayerState): string {
  return OPTIONAL_LAYERS.filter((layer) => state[layer]).join(",");
}

// Storage can throw (private mode, blocked cookies); layers are a nicety, so fail quietly.
export function readStoredLayers(): LayerState | null {
  try {
    return parseLayers(window.localStorage.getItem(LAYERS_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function storeLayers(state: LayerState) {
  try {
    window.localStorage.setItem(LAYERS_STORAGE_KEY, serializeLayers(state));
  } catch {
    /* not persisted; the URL param still carries it */
  }
}

/*
 * <html data-layer-*-landed>: set once a layer's sheet has finished sliding in.
 * Annotations key their write-in / draw-in off it, so they start after the paper lands.
 */
export function markLanded(layer: OptionalLayer, landed: boolean) {
  const root = document.documentElement;
  if (landed) root.setAttribute(`data-layer-${layer}-landed`, "");
  else root.removeAttribute(`data-layer-${layer}-landed`);
}

/** Writes the param onto the current URL without a new history entry (and drops it when empty). */
export function writeLayersToUrl(state: LayerState) {
  const url = new URL(window.location.href);
  const value = serializeLayers(state);
  if (value) url.searchParams.set(LAYER_PARAM, value);
  else url.searchParams.delete(LAYER_PARAM);
  // keep the URL readable: "product,engineering" instead of "product%2Cengineering"
  const search = url.searchParams.toString().replace(/%2C/gi, ",");
  const next = `${url.pathname}${search ? `?${search}` : ""}${url.hash}`;
  if (next !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
    window.history.replaceState(null, "", next);
  }
}
