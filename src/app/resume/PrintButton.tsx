"use client";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn-ink btn-ghost py-1.5 text-sm">
      Print
    </button>
  );
}
