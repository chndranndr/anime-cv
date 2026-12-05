"use client";

import { ShaderMount, getShaderColorFromString } from "@paper-design/shaders-react";
import { INK } from "@/lib/palette";

// Manga speed lines rendered as animated, ordered (Bayer 4×4) dithering.
// Wedges radiate from a focal point, "boil" (re-roll their widths a few times a second
// like hand-drawn effect lines) and carry dashes streaming outward.
// Runs on Paper Shaders' ShaderMount, which pauses itself when off-screen or in a hidden tab.

const fragmentShader = `#version 300 es
precision mediump float;

uniform float u_time;
uniform vec2 u_resolution;
uniform float u_pixelRatio;

uniform vec4 u_colorBack;
uniform vec4 u_colorFront;
uniform float u_pxSize;
uniform float u_focusX;
uniform float u_focusY;
uniform float u_density;
uniform float u_inner;
uniform float u_strength;
uniform float u_boil;

out vec4 fragColor;

const float PI = 3.14159265;
const int bayer4x4[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);

float hash11(float p) {
  p = fract(p * 0.3183099) + 0.1;
  p *= p + 19.19;
  return fract(p * p);
}

float bayer(vec2 cell) {
  ivec2 q = ivec2(mod(cell, 4.));
  return (float(bayer4x4[q.y * 4 + q.x]) + .5) / 16.;
}

void main() {
  float px = max(1., u_pxSize * u_pixelRatio);
  vec2 cell = floor(gl_FragCoord.xy / px);
  vec2 uv = (cell + .5) * px / u_resolution;

  vec2 d = uv - vec2(u_focusX, 1. - u_focusY);
  d.x *= u_resolution.x / u_resolution.y;
  float r = length(d);
  float a = atan(d.y, d.x) / (2. * PI) + .5;

  float n = a * u_density;
  float id = floor(n);
  float fr = fract(n);

  float t = u_time;
  float tick = floor(t * u_boil);
  float h = hash11(id * 1.731 + tick * 7.13);
  float on = step(.32, hash11(id * 3.17 + tick * 1.91));
  float w = .08 + .55 * h;
  float wedge = 1. - smoothstep(w * .6, w, abs(fr - .5) * 2.);

  float s = fract(r * 2.2 - t * .55 + hash11(id) * 3.);
  float dash = .55 + .45 * smoothstep(.0, .25, s) * (1. - smoothstep(.55, .95, s));

  float fade = smoothstep(u_inner, u_inner + .35, r);
  float v = clamp(wedge * on * dash * fade * u_strength, 0., 1.);

  float ink = step(bayer(cell), v);

  vec3 fg = u_colorFront.rgb * u_colorFront.a;
  vec3 bg = u_colorBack.rgb * u_colorBack.a;
  float op = u_colorFront.a * ink;
  vec3 color = fg * ink + bg * (1. - op);
  op += u_colorBack.a * (1. - op);
  fragColor = vec4(color, op);
}
`;

export default function DitherLines({
  focus = [0.78, 0.5],
  density = 120,
  inner = 0.08,
  strength = 1,
  boil = 4,
  pxSize = 3,
  colorFront = INK,
  colorBack = "rgba(0,0,0,0)",
  speed = 1,
  maxPixelCount = 1920 * 1080,
  className = "",
}: {
  focus?: [number, number];
  density?: number;
  inner?: number;
  strength?: number;
  boil?: number;
  pxSize?: number;
  colorFront?: string;
  colorBack?: string;
  speed?: number;
  /** render-resolution cap; the canvas is upscaled with crisp pixels */
  maxPixelCount?: number;
  className?: string;
}) {
  return (
    <ShaderMount
      aria-hidden
      className={`dither-lines pointer-events-none ${className}`}
      fragmentShader={fragmentShader}
      speed={speed}
      maxPixelCount={maxPixelCount}
      uniforms={{
        u_colorBack: getShaderColorFromString(colorBack),
        u_colorFront: getShaderColorFromString(colorFront),
        u_pxSize: pxSize,
        u_focusX: focus[0],
        u_focusY: focus[1],
        u_density: density,
        u_inner: inner,
        u_strength: strength,
        u_boil: boil,
      }}
    />
  );
}
