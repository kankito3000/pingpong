"use client";

import { useRef } from "react";

/*
  The home table. The headline is a rally: one sentence on each side of the net.
  On load the ball makes one legal serve (a bounce on each side) and comes to rest.
  Tap or click anywhere on the table and the ball is played there.
*/
export function HeroTable({ lines }: { lines: readonly [string, string] }) {
  const ball = useRef<HTMLSpanElement>(null);

  function play(e: React.PointerEvent<HTMLDivElement>) {
    const el = ball.current;
    if (!el) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 100;
    const y = ((e.clientY - box.top) / box.height) * 100;
    el.style.animation = "none";
    el.style.left = `${Math.min(98, Math.max(2, x))}%`;
    el.style.top = `${Math.min(97, Math.max(3, y))}%`;
    if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      // The ball leaves the table and lands: bigger means higher.
      el.animate([{ scale: 1 }, { scale: 1.8, offset: 0.45 }, { scale: 1 }], {
        duration: 460,
        easing: "cubic-bezier(0.3, 0, 0.6, 1)",
      });
    }
  }

  return (
    <div className="hero">
      <div className="hero-table" onPointerDown={play}>
        <h1 className="contents">
          <span className="hero-half">{lines[0]} </span>
          <span className="hero-half">{lines[1]}</span>
        </h1>
        <span className="hero-net" aria-hidden="true" />
        <span ref={ball} className="hero-ball" aria-hidden="true" />
      </div>
    </div>
  );
}
