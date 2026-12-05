"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useMotion } from "@/lib/motion";
import { loadPiixpal, loadSakuga } from "@/lib/piixpal";
import { INK, RED } from "@/lib/palette";

const AsciiScene = dynamic(() => import("./AsciiScene"), { ssr: false });
const DitherLines = dynamic(() => import("./DitherLines"), { ssr: false });
const Dithering = dynamic(() => import("@paper-design/shaders-react").then((m) => m.Dithering), { ssr: false });

/** three.js ASCII scene when motion is on; the server-rendered fallback otherwise. */
export function HeroArt({ fallback }: { fallback: React.ReactNode }) {
  const motion = useMotion();
  return motion ? <AsciiScene /> : <>{fallback}</>;
}

/** Animated dithered speed lines (custom Paper shader) when motion is on; nothing otherwise
 *  (pair it with a static <SpeedLines className="static-only"> for --no-anime).
 *  `lazy` mounts the WebGL canvas only while the field is near the viewport, so the page
 *  never holds more than a few GL contexts at once. The wrapper div always renders, so
 *  scroll animations can target it before the canvas exists. */
export function SpeedField({
  className = "",
  lazy = false,
  ...props
}: Omit<React.ComponentProps<typeof DitherLines>, "className"> & { className?: string; lazy?: boolean }) {
  const motion = useMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(!lazy);

  useEffect(() => {
    const el = ref.current;
    if (!lazy || !motion || !el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "60% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [lazy, motion]);

  if (!motion) return null;
  return (
    <div ref={ref} aria-hidden className={className}>
      {near && <DitherLines {...props} className="h-full w-full" />}
    </div>
  );
}

/** Paper Shaders dithering behind a section; screentone when motion is off. */
export function DitherBg({ className = "" }: { className?: string }) {
  const motion = useMotion();
  if (!motion) return <div aria-hidden className={`tone-red absolute inset-0 opacity-60 ${className}`} />;
  return (
    <div aria-hidden className={`absolute inset-0 ${className}`}>
      <Dithering
        colorBack={INK}
        colorFront={RED}
        shape="warp"
        type="4x4"
        size={2.5}
        speed={0.35}
        maxPixelCount={1600 * 900}
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}

/** Primary CTA. Always a real link (hover shows the URL, middle-click and copy-link work,
 *  navigation is never delayed). With motion on, a sakuga-vfx button is drawn inside it as an
 *  inert picture, and clicking the link plays that button's impact. */
export function ImpactLink({ href, children }: { href: string; children: string }) {
  const motion = useMotion();
  const [ready, setReady] = useState(false);
  const fx = useRef<HTMLElement & { impact?: () => void }>(null);

  useEffect(() => {
    if (motion) loadSakuga().then(() => setReady(true)).catch(() => {});
  }, [motion]);

  if (motion && ready) {
    return (
      <a href={href} aria-label={children} className="impact-link" onClick={() => fx.current?.impact?.()}>
        <sakuga-button ref={fx} inert aria-hidden>
          {children}
        </sakuga-button>
      </a>
    );
  }
  return (
    <a href={href} className="btn-ink">
      {children} <span aria-hidden>→</span>
    </a>
  );
}

/** A piixpal pixel critter that lives on its parent element. Decorative, motion-only. */
export function Pal({ pal, ...rest }: { pal: string; on?: string; at?: number; scale?: number; lines?: string; edge?: "text" | "box" }) {
  const motion = useMotion();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!motion) return;
    const load = () => loadPiixpal().then(() => setReady(true)).catch(() => {});
    const t = setTimeout(load, 1200);
    return () => clearTimeout(t);
  }, [motion]);
  if (!motion || !ready) return null;
  return <piix-pal pal={pal} aria-hidden {...rest} />;
}

/** Copy-email button with a sakuga toast. */
export function CopyEmail({ email }: { email: string }) {
  const motion = useMotion();
  const toast = useRef<HTMLElement & { show?: (m: string) => void }>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (motion) loadSakuga().catch(() => {});
  }, [motion]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
      if (motion && toast.current?.show) toast.current.show("Email copied!");
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <>
      <button type="button" onClick={copy} className="btn-ink btn-ghost">
        {copied ? "Copied ✓" : "Copy email"}
      </button>
      {motion && (
        <sakuga-toast ref={toast} duration="2.2" style={{ position: "fixed", left: 24, bottom: 24, zIndex: 60 }} />
      )}
    </>
  );
}
