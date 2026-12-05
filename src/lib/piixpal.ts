"use client";

// Self-hosted piixpal (MIT, https://github.com/diiviikk5/Piixpal), loaded once on demand.
let loading: Promise<unknown> | null = null;

export function loadPiixpal(): Promise<unknown> {
  if (typeof window === "undefined") return Promise.resolve(null);
  const w = window as unknown as { Piixpal?: { _k?: unknown } };
  if (w.Piixpal) return Promise.resolve(w.Piixpal);
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "/vendor/piixpal.min.js";
      s.async = true;
      s.onload = () => resolve(w.Piixpal);
      s.onerror = () => {
        loading = null;
        reject(new Error("piixpal failed to load"));
      };
      document.head.appendChild(s);
    });
  }
  return loading;
}

let sakuga: Promise<void> | null = null;
/** sakuga-vfx (MIT, https://github.com/finktheartist/sakuga-vfx): button + toast custom elements */
export function loadSakuga(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (!sakuga) {
    const one = (src: string) =>
      new Promise<void>((resolve, reject) => {
        const s = document.createElement("script");
        s.src = src;
        s.async = true;
        s.onload = () => resolve();
        s.onerror = () => reject(new Error(src));
        document.head.appendChild(s);
      });
    sakuga = one("/sakuga-vfx/button.js").then(() => one("/sakuga-vfx/toast.js"));
  }
  return sakuga;
}
