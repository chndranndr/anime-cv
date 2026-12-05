import type { DetailedHTMLProps, HTMLAttributes } from "react";

type El<T = Record<string, unknown>> = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & T & { class?: string };

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "sakuga-button": El<{ variant?: "secondary"; type?: string; disabled?: boolean }>;
      "sakuga-toast": El<{ duration?: string | number; message?: string }>;
      "piix-pal": El<{ pal?: string; on?: string; do?: string; at?: string | number; scale?: string | number; hue?: string | number; edge?: "text" | "box"; lines?: string; box?: string }>;
      "piix-avatar": El<{ seed?: string; size?: string | number; scale?: string | number; render?: string; look?: string; "no-shy"?: string; "no-tilt"?: string }>;
    }
  }
}
