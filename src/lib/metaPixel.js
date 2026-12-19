// Meta Pixel (index.html loads it and sends the first PageView). The site is a single-page app,
// so moving between its pages (/, /business, /submitted…) doesn't reload — this sends a PageView
// for each of those moves too. A no-op when the pixel is blocked (ad blockers) or absent.

import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export function usePixelPageViews() {
  const { pathname } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false; // index.html already counted the page the visitor landed on
      return;
    }
    if (typeof window.fbq === "function") window.fbq("track", "PageView");
  }, [pathname]);
}

/**
 * A Pixel event. `eventId` lets Meta match it with the same event sent from the server
 * (Conversions API) and keep only one. A no-op when the pixel is blocked or absent.
 */
const sentIds = new Set();
export function trackPixel(event, params = {}, eventId) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  // One send per event id in this tab (a re-rendered page must not send the same sale twice).
  if (eventId && sentIds.has(eventId)) return;
  if (eventId) sentIds.add(eventId);
  if (eventId) window.fbq("track", event, params, { eventID: eventId });
  else window.fbq("track", event, params);
}

/** Meta's own browser cookies (_fbp, _fbc) — sent with the business form for the Conversions API. */
export function metaCookies() {
  if (typeof document === "undefined") return {};
  const read = (name) => document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))?.[1] ?? null;
  let fbc = read("_fbc");
  // Arrived from a Meta ad but the pixel hasn't written _fbc yet: build it from the click id.
  const fbclid = new URLSearchParams(window.location.search).get("fbclid");
  if (!fbc && fbclid) fbc = `fb.1.${Date.now()}.${fbclid}`;
  const out = { fbp: read("_fbp"), fbc };
  return Object.fromEntries(Object.entries(out).filter(([, v]) => v));
}
