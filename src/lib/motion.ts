"use client";

import { useSyncExternalStore } from "react";

// Motion state lives on <html data-motion="on|off">. An inline script in the root layout
// sets it before first paint from localStorage or prefers-reduced-motion.

export const MOTION_KEY = "motion";

export const motionBootScript = `(function(){try{var d=document.documentElement,s=localStorage.getItem("${MOTION_KEY}"),r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;d.dataset.motion=s==="on"||s==="off"?s:(r?"off":"on")}catch(e){}})();`;

function read(): boolean {
  return document.documentElement.dataset.motion === "on";
}

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
  return () => mo.disconnect();
}

/** true when animations are allowed. Always false during server render and hydration. */
export function useMotion(): boolean {
  return useSyncExternalStore(subscribe, read, () => false);
}

export function setMotion(on: boolean) {
  document.documentElement.dataset.motion = on ? "on" : "off";
  try {
    localStorage.setItem(MOTION_KEY, on ? "on" : "off");
  } catch {}
}
