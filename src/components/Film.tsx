"use client";

import { useState } from "react";

/*
  A film, in a table-shaped frame. Nothing is loaded from YouTube until the visitor
  presses play, so the page stays fast and no third party sees a visit that did not ask for it.
*/
export function Film({ youtube, title }: { youtube: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="relative aspect-table bg-ink">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative block aspect-table w-full bg-ink text-left text-line focus-visible:outline-offset-4"
    >
      <span className="absolute left-[4%] top-[7%] max-w-[70%] text-heading">{title}</span>
      <span className="absolute bottom-[7%] left-[4%] flex items-center gap-3 text-subhead">
        <svg viewBox="0 0 20 20" className="size-[0.9em] fill-current" aria-hidden="true">
          <path d="M3 1.5v17l15-8.5z" />
        </svg>
        <span className="underline-offset-[0.25em] decoration-2 group-hover:underline">Play film</span>
      </span>
      <span className="absolute bottom-[7%] right-[4%] text-note opacity-70">Plays from YouTube</span>
    </button>
  );
}
