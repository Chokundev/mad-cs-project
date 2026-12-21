"use client";

import { useState } from "react";

export default function QuantityPicker() {
  const [qty, setQty] = useState(0);

  return (
    <div className="inline-flex items-center rounded-full bg-[var(--surface-muted)] p-0.5">
      <button
        type="button"
        onClick={() => setQty((q) => Math.max(0, q - 1))}
        className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-sm font-medium transition-[background-color,transform,color] duration-150 hover:bg-[var(--surface)] active:scale-75 ${
          qty === 0 ? "text-[var(--fg-subtle)]" : "text-[var(--fg)]"
        }`}
        aria-label="ลดจำนวน"
      >
        −
      </button>
      <span
        key={qty}
        className={`w-6 text-center text-sm font-semibold tabular-nums text-[var(--fg)] ${
          qty > 0 ? "animate-qty-bump" : ""
        }`}
      >
        {qty}
      </span>
      <button
        type="button"
        onClick={() => setQty((q) => q + 1)}
        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[var(--surface)] text-sm font-medium text-[var(--fg)] shadow-xs transition-[background-color,transform,color] duration-150 hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] active:scale-75"
        aria-label="เพิ่มจำนวน"
      >
        +
      </button>
    </div>
  );
}
