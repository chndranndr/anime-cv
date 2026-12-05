"use client";

import { useEffect, useState } from "react";
import spinners from "cli-spinners";
import { useMotion } from "@/lib/motion";

export function StatusBadge({ text, detail }: { text: string; detail: string }) {
  const motion = useMotion();
  const sp = spinners.dots12;
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!motion) return;
    const t = setInterval(() => setI((n) => (n + 1) % sp.frames.length), sp.interval);
    return () => clearInterval(t);
  }, [motion, sp]);
  return (
    <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 border-2 border-ink bg-paper px-3 py-1.5 font-mono text-[0.8rem]">
      <span aria-hidden className="inline-block min-w-[2ch] text-red">{motion ? sp.frames[i] : "●"}</span>
      <strong className="font-bold">{text}</strong>
      <span className="text-ink-3">· {detail}</span>
    </p>
  );
}
