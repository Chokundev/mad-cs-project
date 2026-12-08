"use client";

import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setLikes(likes + 1)}
      aria-label={`ถูกใจ ${likes}`}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium backdrop-blur-xl transition-transform duration-150 hover:scale-105 active:scale-90 ${
        likes > 0
          ? "bg-[var(--like-active-bg)] text-[var(--like-active-fg)] shadow-[inset_0_1px_0_0_var(--glass-highlight)]"
          : "bg-[var(--like-idle-bg)] text-[var(--like-idle-fg)] shadow-[inset_0_1px_0_0_var(--glass-highlight)]"
      }`}
    >
      <span
        key={likes}
        className={`inline-block text-sm leading-none ${
          likes > 0 ? "animate-heart-pop text-[var(--like-heart)]" : ""
        }`}
      >
        ♥
      </span>
      <span className="tabular-nums">{likes}</span>
    </button>
  );
}
