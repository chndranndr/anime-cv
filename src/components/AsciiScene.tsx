"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { AsciiEffect } from "three/addons/effects/AsciiEffect.js";

// AsciiEffect reads its 2D canvas back with getImageData every frame but creates that
// context without the willReadFrequently hint, so Chrome keeps it on the GPU and warns.
// Add the hint for the 2D contexts created while the effect is constructed.
function withFrequentReadback<T>(make: () => T): T {
  const proto = HTMLCanvasElement.prototype;
  const original = proto.getContext;
  proto.getContext = function (this: HTMLCanvasElement, type: string, options?: object) {
    return original.call(this, type, type === "2d" ? { ...options, willReadFrequently: true } : options);
  } as typeof original;
  try {
    return make();
  } finally {
    proto.getContext = original;
  }
}

// three.js scene rendered as ASCII (after threejs.org/examples/#webgl_effects_ascii).
// Loaded client-only; pauses when off-screen or when the tab is hidden.
export default function AsciiScene() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const renderer = new THREE.WebGLRenderer({ antialias: false });
    const effect = withFrequentReadback(() => new AsciiEffect(renderer, " .:-=+*#%@", { invert: true, resolution: 0.17 }));
    const dom = effect.domElement;
    dom.style.color = "var(--ink)";
    dom.style.backgroundColor = "transparent";
    dom.setAttribute("aria-hidden", "true");
    el.appendChild(dom);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0, 0, 0);
    const camera = new THREE.PerspectiveCamera(55, 1, 1, 1000);
    camera.position.set(0, 0, 420);

    const key = new THREE.PointLight(0xffffff, 3.2, 0, 0);
    key.position.set(500, 500, 500);
    scene.add(key);
    const rim = new THREE.PointLight(0xffffff, 1.1, 0, 0);
    rim.position.set(-500, -300, -200);
    scene.add(rim);

    const mat = new THREE.MeshPhongMaterial({ flatShading: true });
    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(105, 34, 140, 14, 2, 3), mat);
    scene.add(knot);

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      effect.setSize(w, h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const target = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = ((e.clientY - r.top) / r.height - 0.5) * 1.2;
      target.y = ((e.clientX - r.left) / r.width - 0.5) * 1.6;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      const s = (t - start) / 1000;
      knot.rotation.x += (target.x + s * 0.35 - knot.rotation.x) * 0.06;
      knot.rotation.y += (target.y + s * 0.5 - knot.rotation.y) * 0.06;
      effect.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      knot.geometry.dispose();
      mat.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      dom.remove();
    };
  }, []);

  return <div ref={host} className="ascii-out absolute inset-0 overflow-hidden text-[10px] leading-[10px]" />;
}
