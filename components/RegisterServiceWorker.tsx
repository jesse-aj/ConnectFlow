"use client";

import { useEffect } from "react";

// Registers a minimal service worker so the app can be installed to the home screen.
// It does not cache anything: all data still comes from the internet.
export default function RegisterServiceWorker() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);
  return null;
}
