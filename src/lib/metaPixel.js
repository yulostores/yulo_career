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
