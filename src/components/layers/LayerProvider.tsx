"use client";

import { usePathname } from "next/navigation";
import { createContext, Suspense, useCallback, useContext, useEffect, useRef, useState } from "react";
import {
  LAYER_PARAM,
  NO_LAYERS,
  OPTIONAL_LAYERS,
  parseLayers,
  readStoredLayers,
  storeLayers,
  writeLayersToUrl,
  type LayerState,
  type OptionalLayer,
} from "@/lib/layers";

type LayerContextValue = {
  layers: LayerState;
  toggle: (layer: OptionalLayer) => void;
  /** Goes up only on a visitor's toggle, never when state is restored on load (the pencil hint listens for it). */
  toggleCount: number;
  /** False until the real state (URL / storage) has been read after mount. */
  ready: boolean;
};

const LayerContext = createContext<LayerContextValue | null>(null);

export function useLayers() {
  const value = useContext(LayerContext);
  if (!value) throw new Error("useLayers must be used inside <LayerProvider>");
  return value;
}

const readUrlLayers = () => parseLayers(new URLSearchParams(window.location.search).get(LAYER_PARAM));

/*
 * Holds layer state and mirrors it to three places:
 *   <html data-layer-*>  → CSS shows annotations, so server components can carry notes
 *   ?layers=             → shareable links
 *   localStorage         → remembered across visits
 * The server always renders "no layers"; the real state is read after mount.
 */
export function LayerProvider({ children }: { children: React.ReactNode }) {
  // null until mounted: "not read yet" differs from "all off", and must never be saved
  const [stored, setStored] = useState<LayerState | null>(null);
  const layers = stored ?? NO_LAYERS;
  const ready = stored !== null;

  useEffect(() => {
    // URL wins so a shared link shows what the sender saw; then the visitor's last choice.
    // Reading browser-only state after mount is the point, so the extra render is expected.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStored(readUrlLayers() ?? readStoredLayers() ?? NO_LAYERS);
  }, []);

  useEffect(() => {
    if (!stored) return;
    const root = document.documentElement;
    for (const layer of OPTIONAL_LAYERS) {
      if (stored[layer]) root.setAttribute(`data-layer-${layer}`, "on");
      else root.removeAttribute(`data-layer-${layer}`);
    }
    storeLayers(stored);
    writeLayersToUrl(stored);
  }, [stored]);

  const [toggleCount, setToggleCount] = useState(0);

  const toggle = useCallback((layer: OptionalLayer) => {
    setStored((current) => {
      const base = current ?? NO_LAYERS;
      return { ...base, [layer]: !base[layer] };
    });
    setToggleCount((count) => count + 1);
  }, []);

  return (
    <LayerContext.Provider value={{ layers, toggle, toggleCount, ready }}>
      {children}
      {/* isolated in Suspense: it reads the pathname, which mustn't block prerendering the shell */}
      <Suspense fallback={null}>
        <RouteSync layers={layers} setLayers={setStored} />
      </Suspense>
    </LayerContext.Provider>
  );
}

/*
 * <Link> navigations drop the query string. After each route change: if the new
 * URL names layers (a shared link, or back/forward), adopt them; otherwise put
 * the current layers back on the URL.
 */
function RouteSync({ layers, setLayers }: { layers: LayerState; setLayers: (s: LayerState) => void }) {
  const pathname = usePathname();
  const latest = useRef(layers);
  const firstRun = useRef(true);

  useEffect(() => {
    latest.current = layers;
  }, [layers]);

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false; // the provider handles the initial load
      return;
    }
    const fromUrl = readUrlLayers();
    if (fromUrl) setLayers(fromUrl);
    else writeLayersToUrl(latest.current);
  }, [pathname, setLayers]);

  return null;
}
